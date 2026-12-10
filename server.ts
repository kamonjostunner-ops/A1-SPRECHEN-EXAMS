import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import { createHash } from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  assignVoiceForSpeaker,
  detectAcousticProfile,
  detectSpeakerGender,
  detectTeil2Scene,
  detectTeil3Scene,
  inferTurnEmotionStyle,
  naturalizeSpokenText,
  normalizeGermanForSpeech,
  parseDialogueTurns,
  parseTeil1Items,
} from './src/services/hoerenAudioDirector.ts';
import type {
  AcousticProfile,
  AmbienceScene,
  ChimeType,
  GeminiVoiceName,
} from './src/services/hoerenAudioDirector.ts';

interface HoerenTeil {
  teilNumber: number;
  title: string;
  instruction: string;
  audioTranscript: string;
  audioFileName: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const SAMPLE_RATE = 24000;

function getStandardGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// =========================================================================
// 24kHz Mono 16-bit PCM Synthesizers for Official Exam Acoustic Signals
// =========================================================================

function encodeTonePcm(
  freqs: Array<{ freq: number; durationSec: number; startSec: number; gain: number; decay?: number }>,
  totalSec: number
): Buffer {
  const totalSamples = Math.floor(totalSec * SAMPLE_RATE);
  const buf = Buffer.alloc(totalSamples * 2);
  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    let sample = 0;
    for (const tone of freqs) {
      if (t >= tone.startSec && t < tone.startSec + tone.durationSec) {
        const localT = t - tone.startSec;
        const attack = Math.min(1, localT / 0.01);
        const release = Math.min(1, Math.max(0, tone.durationSec - localT) / 0.014);
        const env = Math.exp(-localT * (tone.decay ?? 4.2)) * attack * release;
        sample += Math.sin(2 * Math.PI * tone.freq * localT) * tone.gain * env;
      }
    }
    const clamped = Math.max(-1, Math.min(1, sample));
    buf.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  return buf;
}

function createChimePcm(chime: ChimeType): Buffer {
  let raw: Buffer;
  if (chime === 'pa_ding_dong') {
    const dryBell = encodeTonePcm(
      [
        { freq: 659.25, durationSec: 0.44, startSec: 0.02, gain: 0.34, decay: 4.4 },
        { freq: 1318.5, durationSec: 0.32, startSec: 0.02, gain: 0.08, decay: 6.2 },
        { freq: 523.25, durationSec: 0.64, startSec: 0.32, gain: 0.36, decay: 3.4 },
        { freq: 1046.5, durationSec: 0.48, startSec: 0.32, gain: 0.08, decay: 5.0 },
      ],
      1.05
    );
    // Route PA Ding-Dong through loudspeaker bandpass (300Hz-3.4kHz) + faint hall acoustics
    raw = applyAcousticDsp(dryBell, 'pa', 'pa');
  } else if (chime === 'voicemail_beep') {
    const dryDialBeep = encodeTonePcm(
      [
        // German 425 Hz telephone ring/dial pulse + classic steady 1000 Hz voicemail beep
        { freq: 425, durationSec: 0.2, startSec: 0.04, gain: 0.16, decay: 0.2 },
        { freq: 425, durationSec: 0.2, startSec: 0.34, gain: 0.16, decay: 0.2 },
        { freq: 1000, durationSec: 0.42, startSec: 0.72, gain: 0.28, decay: 0.08 },
      ],
      1.2
    );
    raw = applyTelephoneBandpass300to3400(dryDialBeep, 'phone');
  } else if (chime === 'voicemail_beep_short') {
    const dryShortBeep = encodeTonePcm(
      [{ freq: 1000, durationSec: 0.4, startSec: 0.04, gain: 0.28, decay: 0.08 }],
      0.52
    );
    raw = applyTelephoneBandpass300to3400(dryShortBeep, 'phone');
  } else if (chime === 'radio_jingle') {
    // Soft broadcast studio intro jingle sting (warm pad + ascending triad)
    raw = encodeTonePcm(
      [
        { freq: 261.63, durationSec: 0.88, startSec: 0.02, gain: 0.09, decay: 2.0 },
        { freq: 523.25, durationSec: 0.24, startSec: 0.03, gain: 0.2, decay: 4.8 },
        { freq: 659.25, durationSec: 0.24, startSec: 0.18, gain: 0.22, decay: 4.8 },
        { freq: 783.99, durationSec: 0.28, startSec: 0.33, gain: 0.24, decay: 4.2 },
        { freq: 1046.5, durationSec: 0.52, startSec: 0.48, gain: 0.22, decay: 3.4 },
      ],
      1.05
    );
  } else if (chime === 'radio_jingle_outro') {
    // Soft broadcast studio outro jingle sting (resolving descending cadence)
    raw = encodeTonePcm(
      [
        { freq: 261.63, durationSec: 0.92, startSec: 0.02, gain: 0.09, decay: 2.1 },
        { freq: 783.99, durationSec: 0.24, startSec: 0.03, gain: 0.22, decay: 4.5 },
        { freq: 659.25, durationSec: 0.24, startSec: 0.19, gain: 0.2, decay: 4.5 },
        { freq: 523.25, durationSec: 0.58, startSec: 0.35, gain: 0.25, decay: 3.2 },
      ],
      1.02
    );
  } else {
    raw = encodeTonePcm(
      [
        { freq: 587.33, durationSec: 0.48, startSec: 0.03, gain: 0.26, decay: 4.5 },
        { freq: 880.0, durationSec: 0.52, startSec: 0.22, gain: 0.2, decay: 4.5 },
      ],
      0.8
    );
  }
  // Calibrate chimes to -21.0 LUFS (-4.5 LU below -16.5 LUFS speech) for consistent cues
  return normalizeSegmentLoudness(raw, -21.0, false);
}

function createSilencePcm(durationMs: number): Buffer {
  const samples = Math.max(0, Math.floor((durationMs / 1000) * SAMPLE_RATE));
  return Buffer.alloc(samples * 2);
}

/**
 * Generates a gentle, non-distracting subtle clock-tick PCM track for reading
 * pauses (Einlesezeit), ticking softly once per second with subtle final accents.
 */
function createTickingCountdownPcm(durationMs: number): Buffer {
  const totalSamples = Math.max(0, Math.floor((durationMs / 1000) * SAMPLE_RATE));
  const buf = Buffer.alloc(totalSamples * 2);
  const totalSec = Math.floor(durationMs / 1000);
  const tickLenSamples = Math.floor(0.018 * SAMPLE_RATE);

  for (let sec = 0; sec < totalSec; sec++) {
    const startSample = sec * SAMPLE_RATE + Math.floor(0.08 * SAMPLE_RATE);
    if (startSample >= totalSamples) break;
    const isFinalThree = totalSec - sec <= 3;
    const amp = isFinalThree ? 0.042 : 0.026;
    const freq = isFinalThree ? 1180 : 920;

    for (let i = 0; i < tickLenSamples && startSample + i < totalSamples; i++) {
      const t = i / SAMPLE_RATE;
      const env = Math.exp(-t * 240) * Math.min(1, t / 0.0015);
      const val = (Math.sin(2 * Math.PI * freq * t) * 0.7 + Math.sin(2 * Math.PI * 1950 * t) * 0.3) * amp * env;
      buf.writeInt16LE(Math.round(val * 32767), (startSample + i) * 2);
    }
  }
  return buf;
}

// =========================================================================
// Studio Broadcast Mastering: K-Weighted Gated LUFS, Adaptive AGC & Limiter
// =========================================================================

const TARGET_SPEECH_LUFS = -16.5;
const TRUE_PEAK_CEILING = 0.89125; // -1.0 dBFS

function measureGatedLufs(pcm: Buffer): number {
  const numSamples = Math.floor(pcm.length / 2);
  if (numSamples < 480) return -70;

  // Approximate ITU-R BS.1770 K-weighting: 75Hz HP + gentle upper-mid shelf
  let hpPrev = 0;
  let hpIn = 0;
  let shelfLp = 0;
  const hpAlpha = 0.98;
  const frameLen = Math.floor(0.04 * SAMPLE_RATE); // 40ms frames
  const framePowers: number[] = [];

  for (let start = 0; start < numSamples; start += frameLen) {
    const end = Math.min(numSamples, start + frameLen);
    let sumSq = 0;
    for (let i = start; i < end; i++) {
      const x = pcm.readInt16LE(i * 2) / 32768;
      const hp = hpAlpha * (hpPrev + x - hpIn);
      hpIn = x;
      hpPrev = hp;
      // High-shelf boost above ~1.8kHz
      shelfLp += (hp - shelfLp) * 0.35;
      const kw = hp + 0.32 * (hp - shelfLp);
      sumSq += kw * kw;
    }
    const power = sumSq / Math.max(1, end - start);
    if (power > 2.5e-5) {
      // > ~ -46 dBFS absolute gate
      framePowers.push(power);
    }
  }

  if (framePowers.length === 0) return -70;
  const ungatedMean = framePowers.reduce((a, b) => a + b, 0) / framePowers.length;
  const relGateThreshold = ungatedMean * 0.1; // -10 LU relative gate
  const gated = framePowers.filter((p) => p >= relGateThreshold);
  const finalMean =
    gated.length > 0 ? gated.reduce((a, b) => a + b, 0) / gated.length : ungatedMean;

  return -0.691 + 10 * Math.log10(Math.max(1e-10, finalMean));
}

function normalizeSegmentLoudness(
  pcm: Buffer,
  targetLufs: number = TARGET_SPEECH_LUFS,
  enableSlowAgc: boolean = true
): Buffer {
  const numSamples = Math.floor(pcm.length / 2);
  if (numSamples < 480) return pcm;

  const working = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    working[i] = pcm.readInt16LE(i * 2) / 32768;
  }

  // Optional gentle slow AGC across 320ms blocks to balance quiet vs loud speakers
  if (enableSlowAgc) {
    const blockLen = Math.floor(0.32 * SAMPLE_RATE);
    const blockRms: number[] = [];
    for (let start = 0; start < numSamples; start += blockLen) {
      const end = Math.min(numSamples, start + blockLen);
      let sumSq = 0;
      for (let i = start; i < end; i++) {
        sumSq += working[i] * working[i];
      }
      blockRms.push(Math.sqrt(sumSq / Math.max(1, end - start)));
    }
    const activeBlocks = blockRms.filter((r) => r > 0.012);
    if (activeBlocks.length > 1) {
      const medianRms = activeBlocks.reduce((a, b) => a + b, 0) / activeBlocks.length;
      let envGain = 1.0;
      for (let b = 0; b < blockRms.length; b++) {
        const rms = blockRms[b];
        // Only level active speech blocks; clamp AGC range to [-5.5 dB, +5.5 dB]
        const desiredGain =
          rms > 0.012 ? Math.max(0.53, Math.min(1.88, medianRms / rms)) : 1.0;
        const start = b * blockLen;
        const end = Math.min(numSamples, start + blockLen);
        for (let i = start; i < end; i++) {
          envGain += (desiredGain - envGain) * 0.0005;
          working[i] *= envGain;
        }
      }
    }
  }

  // Write temporary buffer to measure gated LUFS accurately
  const tempBuf = Buffer.alloc(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-0.99, Math.min(0.99, working[i]));
    tempBuf.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }

  const measuredLufs = measureGatedLufs(tempBuf);
  if (measuredLufs <= -65) return tempBuf;

  const deltaDb = Math.max(-14, Math.min(14, targetLufs - measuredLufs));
  const linearGain = Math.pow(10, deltaDb / 20);

  const out = Buffer.alloc(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    let s = working[i] * linearGain;
    // Soft knee ceiling protection before final limiter
    if (Math.abs(s) > 0.85) {
      const sign = s < 0 ? -1 : 1;
      const excess = Math.abs(s) - 0.85;
      s = sign * (0.85 + Math.tanh(excess * 4) * 0.11);
    }
    out.writeInt16LE(Math.round(Math.max(-0.98, Math.min(0.98, s)) * 32767), i * 2);
  }
  return out;
}

function applyBroadcastLimiter(pcm: Buffer): { mastered: Buffer; measuredLufs: number } {
  const numSamples = Math.floor(pcm.length / 2);
  if (numSamples === 0) return { mastered: pcm, measuredLufs: -70 };

  const out = Buffer.alloc(pcm.length);
  let gainEnv = 1.0;

  for (let i = 0; i < numSamples; i++) {
    const x = pcm.readInt16LE(i * 2) / 32768;
    const absX = Math.abs(x);
    const neededGain = absX > TRUE_PEAK_CEILING ? TRUE_PEAK_CEILING / absX : 1.0;
    // Fast attack (~2ms), smooth release (~55ms)
    const coeff = neededGain < gainEnv ? 0.04 : 0.0008;
    gainEnv += (neededGain - gainEnv) * coeff;

    const limited = Math.max(-TRUE_PEAK_CEILING, Math.min(TRUE_PEAK_CEILING, x * gainEnv));
    out.writeInt16LE(Math.round(limited * 32767), i * 2);
  }

  return {
    mastered: out,
    measuredLufs: Math.round(measureGatedLufs(out) * 10) / 10,
  };
}

type RoomReverbType = 'none' | 'pa' | 'hall' | 'cafe' | 'radio';
type FoleyType = 'phone_pickup' | 'phone_hangup' | 'pa_mic_click';

/**
 * Generates subtle mechanical foley cues (handset pickup/hangup clicks, PA mic switch)
 * leveled well below speech so announcements and voicemails feel physically grounded.
 */
function createFoleyPcm(type: FoleyType): Buffer {
  const durationSec = type === 'phone_hangup' ? 0.095 : 0.065;
  const totalSamples = Math.floor(durationSec * SAMPLE_RATE);
  const buf = Buffer.alloc(totalSamples * 2);
  let seed = type === 'phone_hangup' ? 918273 : type === 'phone_pickup' ? 441291 : 773105;
  let lp = 0;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const noise = seed / 0x80000000 - 1.0;
    lp += (noise - lp) * 0.35;

    let sample = 0;
    if (type === 'pa_mic_click') {
      const env1 = t >= 0.008 ? Math.exp(-(t - 0.008) * 140) : 0;
      const env2 = t >= 0.018 ? Math.exp(-(t - 0.018) * 220) : 0;
      sample =
        Math.sin(2 * Math.PI * 380 * t) * 0.065 * env1 +
        (Math.sin(2 * Math.PI * 2150 * t) * 0.03 + lp * 0.04) * env2;
    } else if (type === 'phone_pickup') {
      const env = t >= 0.01 ? Math.exp(-(t - 0.01) * 190) : 0;
      sample = (Math.sin(2 * Math.PI * 1150 * t) * 0.035 + lp * 0.045) * env;
    } else {
      const e1 = t >= 0.012 ? Math.exp(-(t - 0.012) * 240) : 0;
      const e2 = t >= 0.045 ? Math.exp(-(t - 0.045) * 180) : 0;
      sample =
        (Math.sin(2 * Math.PI * 1420 * t) * 0.03 + lp * 0.04) * e1 +
        (Math.sin(2 * Math.PI * 820 * t) * 0.045 + lp * 0.04) * e2;
    }

    const clamped = Math.max(-0.9, Math.min(0.9, sample));
    buf.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  return buf;
}

// ---------------------------------------------------------------------------
// Pure-TS Radix-2 Cooley-Tukey FFT & Partitioned Overlap-Add Room IR Engine
// ---------------------------------------------------------------------------
const IR_BLOCK_SIZE = 4096;
const IR_FFT_SIZE = 8192;

function fftRadix2(re: Float32Array, im: Float32Array, inverse: boolean): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) {
      j ^= bit;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const ang = ((inverse ? 2 : -2) * Math.PI) / len;
    const wStepRe = Math.cos(ang);
    const wStepIm = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      for (let j = 0; j < half; j++) {
        const idx1 = i + j;
        const idx2 = idx1 + half;
        const uRe = re[idx1];
        const uIm = im[idx1];
        const vRe = re[idx2] * wRe - im[idx2] * wIm;
        const vIm = re[idx2] * wIm + im[idx2] * wRe;
        re[idx1] = uRe + vRe;
        im[idx1] = uIm + vIm;
        re[idx2] = uRe - vRe;
        im[idx2] = uIm - vIm;
        const nextWRe = wRe * wStepRe - wIm * wStepIm;
        wIm = wRe * wStepIm + wIm * wStepRe;
        wRe = nextWRe;
      }
    }
  }

  if (inverse) {
    const invN = 1 / n;
    for (let i = 0; i < n; i++) {
      re[i] *= invN;
      im[i] *= invN;
    }
  }
}

interface RoomIrData {
  partitionsRe: Float32Array[];
  partitionsIm: Float32Array[];
  dryGain: number;
  wetGain: number;
  tailSamples: number;
}

function buildRoomImpulseData(room: Exclude<RoomReverbType, 'none'>): RoomIrData {
  const cfgMap: Record<
    Exclude<RoomReverbType, 'none'>,
    {
      durationSec: number;
      rt60Low: number;
      airDampAlpha: number;
      earlyTapsMs: Array<[number, number]>;
      dryGain: number;
      wetGain: number;
      tailSamples: number;
      seed: number;
    }
  > = {
    pa: {
      durationSec: 0.5,
      rt60Low: 0.58,
      airDampAlpha: 0.34,
      earlyTapsMs: [
        [11.5, 0.42],
        [19.2, -0.34],
        [28.4, 0.28],
        [41.0, 0.23],
        [58.5, -0.18],
        [79.3, 0.14],
        [105.0, -0.1],
      ],
      dryGain: 0.88,
      wetGain: 0.24,
      tailSamples: Math.floor(SAMPLE_RATE * 0.44),
      seed: 104729,
    },
    hall: {
      durationSec: 0.34,
      rt60Low: 0.4,
      airDampAlpha: 0.28,
      earlyTapsMs: [
        [8.8, 0.36],
        [16.0, -0.28],
        [24.3, 0.22],
        [34.5, -0.17],
        [47.2, 0.13],
        [62.0, 0.09],
      ],
      dryGain: 0.93,
      wetGain: 0.14,
      tailSamples: Math.floor(SAMPLE_RATE * 0.3),
      seed: 221953,
    },
    cafe: {
      durationSec: 0.22,
      rt60Low: 0.25,
      airDampAlpha: 0.22,
      earlyTapsMs: [
        [6.1, 0.32],
        [11.4, -0.24],
        [17.6, 0.17],
        [25.2, -0.12],
        [34.0, 0.08],
      ],
      dryGain: 0.96,
      wetGain: 0.085,
      tailSamples: Math.floor(SAMPLE_RATE * 0.2),
      seed: 339817,
    },
    radio: {
      durationSec: 0.1,
      rt60Low: 0.11,
      airDampAlpha: 0.26,
      earlyTapsMs: [
        [3.8, 0.26],
        [7.9, -0.18],
        [12.7, 0.11],
        [18.5, -0.07],
      ],
      dryGain: 0.98,
      wetGain: 0.042,
      tailSamples: Math.floor(SAMPLE_RATE * 0.09),
      seed: 447901,
    },
  };

  const cfg = cfgMap[room];
  const irLen = Math.min(IR_BLOCK_SIZE * 3, Math.floor(cfg.durationSec * SAMPLE_RATE));
  const ir = new Float32Array(irLen);

  // Geometric early reflections (pure wet impulse; dry is blended directly for zero-latency phase precision)
  for (const [ms, amp] of cfg.earlyTapsMs) {
    const idx = Math.round((ms / 1000) * SAMPLE_RATE);
    if (idx > 0 && idx < irLen) {
      ir[idx] += amp;
    }
  }

  // Dense diffuse late reverberation tail with exponential decay and frequency-dependent air damping
  const diffuseStart = Math.floor(0.016 * SAMPLE_RATE);
  let seed = cfg.seed;
  let lp = 0;
  for (let i = diffuseStart; i < irLen; i++) {
    const t = (i - diffuseStart) / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.022);
    const decay = Math.exp((-6.9078 * t) / cfg.rt60Low); // -60 dB at rt60Low
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const white = seed / 0x80000000 - 1.0;
    lp += (white - lp) * cfg.airDampAlpha;
    const blendedNoise = lp * (0.55 + 0.45 * Math.exp(-t * 4.5));
    ir[i] += blendedNoise * attack * decay * 0.26;
  }

  // Smooth fade on final 15ms of IR kernel
  const fadeLen = Math.min(360, Math.floor(irLen * 0.15));
  for (let i = 0; i < fadeLen; i++) {
    ir[irLen - 1 - i] *= i / Math.max(1, fadeLen);
  }

  // Unit-energy normalize wet IR kernel so wetGain accurately governs perceived spaciousness
  let energy = 0;
  for (let i = 0; i < irLen; i++) {
    energy += ir[i] * ir[i];
  }
  const norm = energy > 1e-8 ? 1 / Math.sqrt(energy) : 1;
  for (let i = 0; i < irLen; i++) {
    ir[i] *= norm;
  }

  // Slice IR into IR_BLOCK_SIZE partitions and precompute FFT spectra
  const numPartitions = Math.ceil(irLen / IR_BLOCK_SIZE);
  const partitionsRe: Float32Array[] = [];
  const partitionsIm: Float32Array[] = [];
  for (let p = 0; p < numPartitions; p++) {
    const re = new Float32Array(IR_FFT_SIZE);
    const im = new Float32Array(IR_FFT_SIZE);
    const start = p * IR_BLOCK_SIZE;
    const end = Math.min(irLen, start + IR_BLOCK_SIZE);
    for (let i = start; i < end; i++) {
      re[i - start] = ir[i];
    }
    fftRadix2(re, im, false);
    partitionsRe.push(re);
    partitionsIm.push(im);
  }

  return {
    partitionsRe,
    partitionsIm,
    dryGain: cfg.dryGain,
    wetGain: cfg.wetGain,
    tailSamples: cfg.tailSamples,
  };
}

const ROOM_IR_CACHE: Record<Exclude<RoomReverbType, 'none'>, RoomIrData> = {
  pa: buildRoomImpulseData('pa'),
  hall: buildRoomImpulseData('hall'),
  cafe: buildRoomImpulseData('cafe'),
  radio: buildRoomImpulseData('radio'),
};

/**
 * Real Acoustic Room Impulse Response convolution via pure-TS Radix-2 FFT
 * Partitioned Overlap-Add (`pa` concourse, `hall` lecture hall, `cafe` room, `radio` booth).
 */
export function applyDiffuseReverb(pcm: Buffer, room: RoomReverbType): Buffer {
  if (room === 'none' || pcm.length < 480) return pcm;

  const irData = ROOM_IR_CACHE[room];
  const numSamples = Math.floor(pcm.length / 2);
  const totalSamples = numSamples + irData.tailSamples;
  const numBlocks = Math.ceil(totalSamples / IR_BLOCK_SIZE);
  const numPartitions = irData.partitionsRe.length;

  const wetFloat = new Float32Array(numBlocks * IR_BLOCK_SIZE + IR_FFT_SIZE);
  const inHistoryRe: Float32Array[] = [];
  const inHistoryIm: Float32Array[] = [];
  const accumRe = new Float32Array(IR_FFT_SIZE);
  const accumIm = new Float32Array(IR_FFT_SIZE);

  for (let b = 0; b < numBlocks; b++) {
    const blockRe = new Float32Array(IR_FFT_SIZE);
    const blockIm = new Float32Array(IR_FFT_SIZE);
    const offset = b * IR_BLOCK_SIZE;
    const copyLen = Math.max(0, Math.min(IR_BLOCK_SIZE, numSamples - offset));
    for (let i = 0; i < copyLen; i++) {
      blockRe[i] = pcm.readInt16LE((offset + i) * 2) / 32768;
    }
    fftRadix2(blockRe, blockIm, false);

    inHistoryRe.unshift(blockRe);
    inHistoryIm.unshift(blockIm);
    if (inHistoryRe.length > numPartitions) {
      inHistoryRe.pop();
      inHistoryIm.pop();
    }

    accumRe.fill(0);
    accumIm.fill(0);
    for (let p = 0; p < inHistoryRe.length; p++) {
      const xRe = inHistoryRe[p];
      const xIm = inHistoryIm[p];
      const hRe = irData.partitionsRe[p];
      const hIm = irData.partitionsIm[p];
      for (let k = 0; k < IR_FFT_SIZE; k++) {
        accumRe[k] += xRe[k] * hRe[k] - xIm[k] * hIm[k];
        accumIm[k] += xRe[k] * hIm[k] + xIm[k] * hRe[k];
      }
    }

    fftRadix2(accumRe, accumIm, true);
    for (let i = 0; i < IR_FFT_SIZE; i++) {
      wetFloat[offset + i] += accumRe[i];
    }
  }

  const out = Buffer.alloc(totalSamples * 2);
  const fadeStart = Math.max(0, totalSamples - 960);
  for (let i = 0; i < totalSamples; i++) {
    const dry = i < numSamples ? pcm.readInt16LE(i * 2) / 32768 : 0;
    const tailFade = i > fadeStart ? Math.max(0, (totalSamples - i) / 960) : 1.0;
    const mixed = (dry * irData.dryGain + wetFloat[i] * irData.wetGain) * tailFade;
    const clamped = Math.max(-0.98, Math.min(0.98, mixed));
    out.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  return out;
}

interface BiquadCoeffs {
  b0: number;
  b1: number;
  b2: number;
  a1: number;
  a2: number;
}

function makeBiquadCoeffs(
  type: 'highpass' | 'lowpass' | 'peaking' | 'bandpass',
  fc: number,
  q: number,
  gainDb: number = 0
): BiquadCoeffs {
  const w0 = (2 * Math.PI * fc) / SAMPLE_RATE;
  const cosW0 = Math.cos(w0);
  const sinW0 = Math.sin(w0);
  const alpha = sinW0 / (2 * q);

  let b0 = 1;
  let b1 = 0;
  let b2 = 0;
  let a0 = 1;
  let a1 = 0;
  let a2 = 0;

  if (type === 'highpass') {
    b0 = (1 + cosW0) / 2;
    b1 = -(1 + cosW0);
    b2 = (1 + cosW0) / 2;
    a0 = 1 + alpha;
    a1 = -2 * cosW0;
    a2 = 1 - alpha;
  } else if (type === 'lowpass') {
    b0 = (1 - cosW0) / 2;
    b1 = 1 - cosW0;
    b2 = (1 - cosW0) / 2;
    a0 = 1 + alpha;
    a1 = -2 * cosW0;
    a2 = 1 - alpha;
  } else if (type === 'bandpass') {
    // Constant 0 dB peak gain at fc with exact 0 deg phase shift at fc
    b0 = alpha;
    b1 = 0;
    b2 = -alpha;
    a0 = 1 + alpha;
    a1 = -2 * cosW0;
    a2 = 1 - alpha;
  } else {
    const a = Math.pow(10, gainDb / 40);
    b0 = 1 + alpha * a;
    b1 = -2 * cosW0;
    b2 = 1 - alpha * a;
    a0 = 1 + alpha / a;
    a1 = -2 * cosW0;
    a2 = 1 - alpha / a;
  }

  return {
    b0: b0 / a0,
    b1: b1 / a0,
    b2: b2 / a0,
    a1: a1 / a0,
    a2: a2 / a0,
  };
}

const HPF_300 = makeBiquadCoeffs('highpass', 300, Math.SQRT1_2);
const LPF_3400 = makeBiquadCoeffs('lowpass', 3400, Math.SQRT1_2);
const PA_PRESENCE_1450 = makeBiquadCoeffs('peaking', 1450, 1.1, 2.5);
const SIB_HPF_5200 = makeBiquadCoeffs('highpass', 5200, Math.SQRT1_2);
const SIB_LPF_9500 = makeBiquadCoeffs('lowpass', 9500, Math.SQRT1_2);
const DEESS_BPF_6800 = makeBiquadCoeffs('bandpass', 6800, 0.9);

/**
 * Dynamic De-Esser targeting 5.2 - 9.5 kHz TTS sibilance (s, ss, ß, z, sch).
 * Uses a 0-deg phase-matched 6.8 kHz constant-0dB bandpass subtraction loop so
 * vowels and lower formants stay completely untouched while sibilants are tamed up to -6.8 dB.
 */
export function applyDynamicDeEsser(pcm: Buffer): Buffer {
  const numSamples = Math.floor(pcm.length / 2);
  if (numSamples < 64) return pcm;

  const scSamples = new Float32Array(numSamples);
  const notchSamples = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    const s = pcm.readInt16LE(i * 2) / 32768;
    scSamples[i] = s;
    notchSamples[i] = s;
  }

  runBiquadChain(scSamples, [SIB_HPF_5200, SIB_LPF_9500]);
  runBiquadChain(notchSamples, [DEESS_BPF_6800]);

  const out = Buffer.alloc(numSamples * 2);
  let envBroadSq = 0;
  let envSibSq = 0;
  let reduction = 0;

  for (let i = 0; i < numSamples; i++) {
    const x = pcm.readInt16LE(i * 2) / 32768;
    const sc = scSamples[i];

    envBroadSq += (x * x - envBroadSq) * 0.008;
    envSibSq += (sc * sc - envSibSq) * 0.025;

    const rmsBroad = Math.sqrt(envBroadSq);
    const rmsSib = Math.sqrt(envSibSq);
    const sibRatio = rmsSib / Math.max(0.006, rmsBroad);

    let targetReduction = 0;
    if (rmsSib > 0.011 && sibRatio > 0.24) {
      const excess = Math.min(1.0, (sibRatio - 0.24) / 0.42);
      targetReduction = excess * 0.55; // up to ~ -6.9 dB dynamic cut at 6.8 kHz
    }

    // Fast 1.5ms attack, smooth 30ms release
    const envCoeff = targetReduction > reduction ? 0.032 : 0.0014;
    reduction += (targetReduction - reduction) * envCoeff;

    const deEssed = x - reduction * notchSamples[i];
    const clamped = Math.max(-0.98, Math.min(0.98, deEssed));
    out.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  return out;
}

/**
 * Injects ultra-subtle, vocal-tract-filtered breath intakes (~145ms, ~-35 dBFS) right before
 * genuine speech onsets preceded by >=320ms of silence so long German passages breathe naturally.
 */
export function injectSubtleBreathIntakes(pcm: Buffer): Buffer {
  const numSamples = Math.floor(pcm.length / 2);
  const frameLen = 480; // 20ms
  const totalFrames = Math.floor(numSamples / frameLen);
  if (totalFrames < 30) return pcm;

  const frameRms = new Float32Array(totalFrames);
  for (let f = 0; f < totalFrames; f++) {
    const start = f * frameLen;
    let sumSq = 0;
    for (let i = 0; i < frameLen; i++) {
      const x = pcm.readInt16LE((start + i) * 2) / 32768;
      sumSq += x * x;
    }
    frameRms[f] = Math.sqrt(sumSq / frameLen);
  }

  const out = Buffer.from(pcm);
  const breathSamples = Math.floor(0.145 * SAMPLE_RATE); // 145ms
  const preGapSamples = Math.floor(0.035 * SAMPLE_RATE); // ends 35ms before speech onset
  let silentStreak = 0;
  let lastBreathFrame = -400;
  let breathsAdded = 0;
  let seed = 884217;

  for (let f = 0; f < totalFrames - 2 && breathsAdded < 8; f++) {
    if (frameRms[f] < 0.0085) {
      silentStreak++;
      continue;
    }

    const isStrongOnset = frameRms[f] > 0.025 && frameRms[f + 1] > 0.018;
    if (silentStreak >= 16 && isStrongOnset && f >= 12 && f - lastBreathFrame >= 350) {
      const onsetSample = f * frameLen;
      const endSample = onsetSample - preGapSamples;
      const startSample = endSample - breathSamples;
      if (startSample >= 0) {
        let lp1 = 0;
        let lp2 = 0;
        let hpPrev = 0;
        let hpIn = 0;
        for (let k = 0; k < breathSamples; k++) {
          const pos = k / breathSamples;
          // Gentle inhaled rise then soft fall
          const env =
            pos < 0.35
              ? Math.sin((pos / 0.35) * (Math.PI / 2))
              : Math.cos(((pos - 0.35) / 0.65) * (Math.PI / 2));

          seed = (seed * 1664525 + 1013904223) >>> 0;
          const white = seed / 0x80000000 - 1.0;
          lp1 += (white - lp1) * 0.24;
          lp2 += (lp1 - lp2) * 0.18;
          const hp = 0.88 * (hpPrev + lp2 - hpIn);
          hpIn = lp2;
          hpPrev = hp;

          const breathSample = hp * env * env * 0.075;
          const targetIdx = startSample + k;
          const orig = out.readInt16LE(targetIdx * 2) / 32768;
          const mixed = Math.max(-0.98, Math.min(0.98, orig + breathSample));
          out.writeInt16LE(Math.round(mixed * 32767), targetIdx * 2);
        }
        lastBreathFrame = f;
        breathsAdded++;
      }
    }
    silentStreak = 0;
  }

  return out;
}

function runBiquadChain(samples: Float32Array, chain: BiquadCoeffs[]): void {
  for (const c of chain) {
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let i = 0; i < samples.length; i++) {
      const x = samples[i];
      const y = c.b0 * x + c.b1 * x1 + c.b2 * x2 - c.a1 * y1 - c.a2 * y2;
      x2 = x1;
      x1 = x;
      y2 = y1;
      y1 = y;
      samples[i] = y;
    }
  }
}

/**
 * Applies authentic 300 Hz - 3.4 kHz 2nd-order Butterworth bandpass filtering
 * (plus PA loudspeaker mid-presence or gentle telephone handset saturation).
 */
function applyTelephoneBandpass300to3400(pcm: Buffer, profile: 'pa' | 'phone'): Buffer {
  const numSamples = Math.floor(pcm.length / 2);
  if (numSamples === 0) return pcm;
  const floatBuf = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    floatBuf[i] = pcm.readInt16LE(i * 2) / 32768;
  }

  const chain =
    profile === 'pa' ? [HPF_300, LPF_3400, PA_PRESENCE_1450] : [HPF_300, LPF_3400];
  runBiquadChain(floatBuf, chain);

  const out = Buffer.alloc(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    const shaped =
      profile === 'phone' ? Math.tanh(floatBuf[i] * 1.28) * 0.92 : floatBuf[i] * 0.98;
    const clamped = Math.max(-0.98, Math.min(0.98, shaped));
    out.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  return out;
}

function applyAcousticDsp(
  pcm: Buffer,
  profile: AcousticProfile,
  roomReverb: RoomReverbType = 'none'
): Buffer {
  if (profile === 'clean' && roomReverb === 'none') {
    return pcm;
  }
  const numSamples = Math.floor(pcm.length / 2);

  if (profile === 'clean') {
    return applyDiffuseReverb(pcm, roomReverb);
  }

  if (profile === 'radio') {
    // Subtle broadcast high-pass cleanup (>= 90Hz) + tight radio studio presence
    const out = Buffer.from(pcm);
    let prevHp = 0;
    let prevIn = 0;
    const hpAlpha = 0.975;
    for (let i = 0; i < numSamples; i++) {
      const x = out.readInt16LE(i * 2) / 32768;
      const hp = hpAlpha * (prevHp + x - prevIn);
      prevIn = x;
      prevHp = hp;
      const clamped = Math.max(-0.98, Math.min(0.98, hp * 1.04));
      out.writeInt16LE(Math.round(clamped * 32767), i * 2);
    }
    return applyDiffuseReverb(out, roomReverb === 'none' ? 'radio' : roomReverb);
  }

  // Exact 300 Hz - 3.4 kHz Butterworth telephone/loudspeaker bandpass EQ
  const filtered = applyTelephoneBandpass300to3400(pcm, profile);
  const effectiveRoom =
    roomReverb !== 'none' ? roomReverb : profile === 'pa' ? 'pa' : 'none';
  return applyDiffuseReverb(filtered, effectiveRoom);
}

/**
 * Synthesizes subtle scene-aware ambient room/crowd/line tone plus sparse organic foley
 * (e.g. distant café porcelain clink) and mixes it beneath speech PCM using a 20ms RMS
 * envelope follower for smooth automatic ducking.
 */
function mixSceneAmbienceWithDucking(voicePcm: Buffer, scene: AmbienceScene): Buffer {
  if (scene === 'none' || voicePcm.length < 4) {
    return voicePcm;
  }
  const out = Buffer.from(voicePcm);
  const numSamples = Math.floor(out.length / 2);

  // Scene base amplitude (subtle, realistic, never fatiguing)
  const baseLevel =
    scene === 'cafe'
      ? 0.036
      : scene === 'pa'
      ? 0.038
      : scene === 'hall'
      ? 0.02
      : scene === 'phone'
      ? 0.015
      : 0.008; // radio studio room warmth

  // Deterministic pseudo-random filtered noise + slow organic room modulation
  let seed = 133791;
  let lp1 = 0;
  let lp2 = 0;
  let hpPrev = 0;
  let hpIn = 0;

  // Frame RMS ducking envelope (20ms window = 480 samples)
  const frameLen = 480;
  const clinkPeriod = Math.floor(SAMPLE_RATE * 6.8);
  const clinkOffset = Math.floor(SAMPLE_RATE * 2.4);
  let duckEnv = 1.0;

  for (let start = 0; start < numSamples; start += frameLen) {
    const end = Math.min(numSamples, start + frameLen);
    let sumSq = 0;
    for (let i = start; i < end; i++) {
      const s = out.readInt16LE(i * 2) / 32768;
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, end - start));
    // Duck smoothly down to 26% beneath speech, lift back to 100% during gaps
    const targetDuck = rms > 0.014 ? 0.26 : 1.0;

    for (let i = start; i < end; i++) {
      duckEnv += (targetDuck - duckEnv) * (targetDuck < duckEnv ? 0.003 : 0.0008);

      // Fast LCG noise [-1, 1]
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const white = seed / 0x80000000 - 1.0;

      // Scene tonal shaping
      lp1 += (white - lp1) * (scene === 'phone' ? 0.38 : scene === 'pa' ? 0.24 : 0.16);
      lp2 += (lp1 - lp2) * (scene === 'hall' ? 0.08 : 0.14);
      const hp = 0.94 * (hpPrev + lp2 - hpIn);
      hpIn = lp2;
      hpPrev = hp;

      const t = i / SAMPLE_RATE;
      const organicSwell =
        scene === 'cafe' || scene === 'pa'
          ? 0.8 + 0.2 * Math.sin(2 * Math.PI * 0.22 * t) * Math.cos(2 * Math.PI * 0.13 * t)
          : 1.0;

      let ambSample = hp * baseLevel * duckEnv * organicSwell;
      if (scene === 'cafe') {
        // Ultra-subtle warm low-mid room resonance + sparse distant cup/spoon clink during pauses
        ambSample += Math.sin(2 * Math.PI * 165 * t) * 0.0012 * duckEnv;
        const cyclePos = (i + clinkOffset) % clinkPeriod;
        if (cyclePos < 1800) {
          const ct = cyclePos / SAMPLE_RATE;
          const clinkEnv = Math.exp(-ct * 55) * Math.min(1, ct / 0.002);
          const clinkTone =
            Math.sin(2 * Math.PI * 2040 * ct) * 0.008 +
            Math.sin(2 * Math.PI * 3390 * ct) * 0.005;
          ambSample += clinkTone * clinkEnv * duckEnv;
        }
      } else if (scene === 'phone') {
        ambSample += Math.sin(2 * Math.PI * 425 * t) * 0.0008 * duckEnv;
      }

      const orig = out.readInt16LE(i * 2) / 32768;
      const mixed = Math.max(-0.98, Math.min(0.98, orig + ambSample));
      out.writeInt16LE(Math.round(mixed * 32767), i * 2);
    }
  }
  return out;
}

function buildWavHeader(pcmByteLength: number): Buffer {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmByteLength, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmByteLength, 40);
  return header;
}

function extractRawPcm(base64Audio: string): Buffer {
  const buf = Buffer.from(base64Audio, 'base64');
  const hasRiffHeader = buf.length > 44 && buf.subarray(0, 4).toString('ascii') === 'RIFF';
  return hasRiffHeader ? buf.subarray(44) : buf;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseRateLimitError(err: unknown): { isRateLimit: boolean; retryAfterSec: number; message: string } {
  const message = err instanceof Error ? err.message : String(err);
  const isRateLimit =
    /429|rate\s*limit|resource_exhausted|quota/i.test(message) ||
    (typeof err === 'object' && err !== null && (err as { status?: number }).status === 429);
  const match = message.match(/retry\s+in\s+(\d+(?:\.\d+)?)\s*s/i);
  const retryAfterSec = match ? Math.ceil(Number(match[1])) : 15;
  return { isRateLimit, retryAfterSec, message };
}

async function withRateLimitRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err: unknown) {
    const info = parseRateLimitError(err);
    if (info.isRateLimit && info.retryAfterSec <= 10) {
      await sleep((info.retryAfterSec + 0.5) * 1000);
      return await fn();
    }
    throw err;
  }
}

interface MultiSpeakerBlock {
  speaker: string;
  text: string;
  style: string;
}

interface SpeakerVoicePair {
  speaker: string;
  voice: GeminiVoiceName;
}

const serverWavCache = new Map<string, Buffer>();

async function synthesizeRawMultiSpeakerPcm(
  ai: GoogleGenAI,
  blocks: MultiSpeakerBlock[],
  speakers: SpeakerVoicePair[]
): Promise<Buffer> {
  const input = blocks.map((b, idx) => ({
    type: 'text' as const,
    text: `${b.speaker}: ${b.text}`,
    annotations: [
      {
        type: 'speech_metadata' as const,
        speaker: b.speaker,
        style:
          idx < blocks.length - 1
            ? `${b.style} Finish cleanly and pause briefly before the next speaker begins.`
            : b.style,
      },
    ],
  }));

  const interaction = await withRateLimitRetry(() =>
    ai.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input,
      response_format: {
        type: 'audio',
        mime_type: 'audio/l16',
        sample_rate: SAMPLE_RATE,
      },
      generation_config: {
        speech_config: {
          speakers: speakers.map((s) => ({ speaker: s.speaker, voice: s.voice })),
        },
      },
    })
  );

  const base64Audio = interaction.output_audio?.data;
  if (!base64Audio) {
    throw new Error('No audio data returned by multi-speaker TTS.');
  }
  return extractRawPcm(base64Audio);
}

export function postProcessVoiceSegment(
  rawPcm: Buffer,
  acoustic: AcousticProfile,
  roomReverb: RoomReverbType,
  ambience: AmbienceScene
): Buffer {
  const deEssed = applyDynamicDeEsser(rawPcm);
  const textured = applyAcousticDsp(deEssed, acoustic, roomReverb);
  const leveledVoice = normalizeSegmentLoudness(textured, TARGET_SPEECH_LUFS, true);
  const withBreaths =
    acoustic !== 'phone' && (roomReverb !== 'none' || ambience !== 'none')
      ? injectSubtleBreathIntakes(leveledVoice)
      : leveledVoice;
  return mixSceneAmbienceWithDucking(withBreaths, ambience);
}

function applyEdgeFadePcm(pcm: Buffer, fadeMs: number = 12): Buffer {
  const out = Buffer.from(pcm);
  const numSamples = Math.floor(out.length / 2);
  const fadeSamples = Math.min(Math.floor(numSamples / 3), Math.floor((fadeMs / 1000) * SAMPLE_RATE));
  for (let i = 0; i < fadeSamples; i++) {
    const g = i / Math.max(1, fadeSamples);
    const sStart = out.readInt16LE(i * 2) / 32768;
    out.writeInt16LE(Math.round(sStart * g * 32767), i * 2);
    const endIdx = numSamples - 1 - i;
    const sEnd = out.readInt16LE(endIdx * 2) / 32768;
    out.writeInt16LE(Math.round(sEnd * g * 32767), endIdx * 2);
  }
  return out;
}

/**
 * Splits a multi-block raw PCM buffer at inter-turn silence valleys guided by
 * expected character proportions. Returns null if any boundary lacks a safe
 * silence gap (>= 120ms), preventing clipped words on fallback.
 */
function splitPcmAtBlockBoundaries(pcm: Buffer, weights: number[]): Buffer[] | null {
  if (weights.length <= 1) return [pcm];
  const numSamples = Math.floor(pcm.length / 2);
  const frameLen = 480; // 20ms frames
  const totalFrames = Math.floor(numSamples / frameLen);
  if (totalFrames < weights.length * 10) return null;

  const frameRms = new Float32Array(totalFrames);
  for (let f = 0; f < totalFrames; f++) {
    const start = f * frameLen;
    let sumSq = 0;
    for (let i = 0; i < frameLen; i++) {
      const x = pcm.readInt16LE((start + i) * 2) / 32768;
      sumSq += x * x;
    }
    frameRms[f] = Math.sqrt(sumSq / frameLen);
  }

  const totalWeight = weights.reduce((a, b) => a + Math.max(1, b), 0);
  const splitSamples: number[] = [0];
  let cumWeight = 0;
  let prevBoundaryFrame = 4;

  for (let k = 0; k < weights.length - 1; k++) {
    cumWeight += Math.max(1, weights[k]);
    const frac = cumWeight / totalWeight;
    const expectedFrame = Math.round(frac * totalFrames);
    const searchRadius = Math.max(18, Math.round(totalFrames * 0.16));
    const winStart = Math.max(prevBoundaryFrame + 8, expectedFrame - searchRadius);
    const winEnd = Math.min(totalFrames - 8, expectedFrame + searchRadius);
    if (winStart >= winEnd) return null;

    // Locate the longest contiguous silence valley (RMS < 0.0075) within the window
    let bestRunLen = 0;
    let bestRunMid = -1;
    let curRunStart = -1;
    for (let f = winStart; f <= winEnd; f++) {
      if (frameRms[f] < 0.0075) {
        if (curRunStart === -1) curRunStart = f;
        const len = f - curRunStart + 1;
        if (len > bestRunLen) {
          bestRunLen = len;
          bestRunMid = Math.floor((curRunStart + f) / 2);
        }
      } else {
        curRunStart = -1;
      }
    }

    // Require at least 120ms (6 frames) of silence so we never slice inside spoken syllables
    if (bestRunLen < 6 || bestRunMid <= prevBoundaryFrame) {
      return null;
    }
    prevBoundaryFrame = bestRunMid;
    splitSamples.push(bestRunMid * frameLen);
  }
  splitSamples.push(numSamples);

  const slices: Buffer[] = [];
  for (let i = 0; i < splitSamples.length - 1; i++) {
    const slice = pcm.subarray(splitSamples[i] * 2, splitSamples[i + 1] * 2);
    slices.push(applyEdgeFadePcm(slice, 10));
  }
  return slices;
}

/**
 * Generates an official multi-speaker, acoustically textured Hören Teil WAV using
 * batched multi-speaker requests (1-2 API calls max per Teil) so Free Tier RPM limits
 * are respected while delivering dry studio narrator cues, per-item acoustic environments,
 * diffuse room reverb, foley cues, natural conversational turns, and LUFS mastering.
 */
async function buildStudioHoerenWav(
  ai: GoogleGenAI,
  teil: HoerenTeil
): Promise<{ wavBuffer: Buffer; measuredLufs: number }> {
  const pcmParts: Buffer[] = [];

  if (teil.teilNumber === 1) {
    const items = parseTeil1Items(teil.audioTranscript);
    const firstHalf = items.slice(0, 3);
    const secondHalf = items.slice(3);

    type BatchMeta = { kind: 'narrator' } | { kind: 'item'; item: (typeof items)[number] };

    const buildTeil1SplitBlocks = (
      batchItems: typeof items,
      includeIntro: boolean,
      includeRepeatCue: boolean,
      includeOutro: boolean,
      speakerFemaleLabel: string,
      speakerMaleLabel: string
    ): { blocks: MultiSpeakerBlock[]; metas: BatchMeta[] } => {
      const blocks: MultiSpeakerBlock[] = [];
      const metas: BatchMeta[] = [];

      if (includeIntro) {
        blocks.push({
          speaker: 'Ansager',
          text: normalizeGermanForSpeech(
            'Hören, Teil 1. Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.'
          ),
          style: 'Formal, clear, calm official German (de-DE) Goethe-Institut exam narrator.',
        });
        metas.push({ kind: 'narrator' });
      }

      if (includeRepeatCue) {
        blocks.push({
          speaker: 'Ansager',
          text: 'Sie hören diesen Text noch einmal.',
          style: 'Formal, clear, calm official German (de-DE) exam narrator.',
        });
        metas.push({ kind: 'narrator' });
      }

      batchItems.forEach((item, idx) => {
        const { acoustic } = detectAcousticProfile(item.situation, 1);
        const itemContext = acoustic === 'phone' ? 'phone' : acoustic === 'pa' ? 'pa' : 'monologue';
        const spokenText = naturalizeSpokenText(item.text, { mode: 'announcement' });
        const paceHint =
          idx % 2 === 0
            ? 'Speak at a relaxed natural pace (~0.97x) with clear 350ms pauses between sentences.'
            : 'Speak at a crisp natural pace (~1.02x) with clear 350ms pauses between sentences.';
        const baseStyle =
          acoustic === 'phone'
            ? `Realistic German telephone voicemail or office message, natural everyday pacing. ${paceHint}`
            : acoustic === 'pa'
            ? `Clear German public announcement over loudspeaker, informative everyday tone. ${paceHint}`
            : `Clear everyday German spoken message. ${paceHint}`;

        blocks.push({
          speaker: 'Ansager',
          text: `Nummer ${item.number}.`,
          style: 'Clear official German (de-DE) exam narrator.',
        });
        metas.push({ kind: 'narrator' });

        blocks.push({
          speaker: idx % 2 === 0 ? speakerFemaleLabel : speakerMaleLabel,
          text: spokenText,
          style: inferTurnEmotionStyle(spokenText, baseStyle, itemContext),
        });
        metas.push({ kind: 'item', item });
      });

      if (includeOutro) {
        blocks.push({
          speaker: 'Ansager',
          text: 'Ende von Teil 1.',
          style: 'Formal German (de-DE) exam narrator.',
        });
        metas.push({ kind: 'narrator' });
      }

      return { blocks, metas };
    };

    const appendItemMastered = (
      itemPcm: Buffer,
      item: (typeof items)[number],
      numPcm: Buffer,
      repeatCuePcm: Buffer | null,
      isLastItem: boolean
    ) => {
      const { acoustic, chime } = detectAcousticProfile(item.situation, 1);
      const ambience: AmbienceScene =
        acoustic === 'pa'
          ? 'pa'
          : acoustic === 'phone'
          ? 'phone'
          : acoustic === 'radio'
          ? 'radio'
          : 'none';
      const room: RoomReverbType =
        acoustic === 'pa' ? 'pa' : acoustic === 'radio' ? 'radio' : 'none';
      const masteredItem = postProcessVoiceSegment(itemPcm, acoustic, room, ambience);

      const pushSinglePass = (cue: ChimeType) => {
        pcmParts.push(createChimePcm(cue));
        pcmParts.push(createSilencePcm(260));
        if (acoustic === 'phone') {
          pcmParts.push(createFoleyPcm('phone_pickup'));
        } else if (acoustic === 'pa') {
          pcmParts.push(createFoleyPcm('pa_mic_click'));
        }
        pcmParts.push(masteredItem);
        if (acoustic === 'phone') {
          pcmParts.push(createFoleyPcm('phone_hangup'));
        } else if (acoustic === 'pa') {
          pcmParts.push(createFoleyPcm('pa_mic_click'));
        }
      };

      const secondPassCue: ChimeType =
        chime === 'voicemail_beep' ? 'voicemail_beep_short' : chime;

      pcmParts.push(numPcm);
      pcmParts.push(createSilencePcm(300));
      pushSinglePass(chime);
      pcmParts.push(createSilencePcm(5000)); // 5s pause before repeat announcement
      if (repeatCuePcm) {
        pcmParts.push(repeatCuePcm);
        pcmParts.push(createSilencePcm(280));
      }
      pushSinglePass(secondPassCue);
      pcmParts.push(createSilencePcm(10000)); // 10s answer pause
      if (!isLastItem) {
        pcmParts.push(createSilencePcm(800));
      }
    };

    const b1 = buildTeil1SplitBlocks(firstHalf, true, true, secondHalf.length === 0, 'SprecherinA', 'SprecherA');
    const raw1 = await synthesizeRawMultiSpeakerPcm(ai, b1.blocks, [
      { speaker: 'Ansager', voice: 'Fenrir' },
      { speaker: 'SprecherinA', voice: 'Kore' },
      { speaker: 'SprecherA', voice: 'Puck' },
    ]);
    const slices1 = splitPcmAtBlockBoundaries(
      raw1,
      b1.blocks.map((b) => b.text.length + 12)
    );

    let repeatCueDry: Buffer | null = null;
    if (slices1) {
      let ptr = 0;
      // Intro
      pcmParts.push(postProcessVoiceSegment(slices1[ptr++], 'clean', 'none', 'none'));
      pcmParts.push(createTickingCountdownPcm(4000));
      // Shared repeat cue ("Sie hören diesen Text noch einmal.")
      repeatCueDry = postProcessVoiceSegment(slices1[ptr++], 'clean', 'none', 'none');

      firstHalf.forEach((item, idx) => {
        const numPcm = postProcessVoiceSegment(slices1[ptr++], 'clean', 'none', 'none');
        const itemRaw = slices1[ptr++];
        const isLastOverall = secondHalf.length === 0 && idx === firstHalf.length - 1;
        appendItemMastered(itemRaw, item, numPcm, repeatCueDry, isLastOverall);
      });
      if (secondHalf.length === 0 && ptr < slices1.length) {
        pcmParts.push(postProcessVoiceSegment(slices1[ptr], 'clean', 'none', 'none'));
      }
    } else {
      // Safe fallback if silence valleys were tight: apply first item's acoustics uniformly
      const fallbackAcoustic = detectAcousticProfile(firstHalf[0]?.situation || '', 1);
      const fallbackAmbience: AmbienceScene =
        fallbackAcoustic.acoustic === 'pa'
          ? 'pa'
          : fallbackAcoustic.acoustic === 'phone'
          ? 'phone'
          : fallbackAcoustic.acoustic === 'radio'
          ? 'radio'
          : 'none';
      pcmParts.push(createChimePcm(fallbackAcoustic.chime));
      pcmParts.push(createSilencePcm(350));
      pcmParts.push(
        postProcessVoiceSegment(
          raw1,
          fallbackAcoustic.acoustic,
          fallbackAcoustic.acoustic === 'pa' ? 'pa' : fallbackAcoustic.acoustic === 'radio' ? 'radio' : 'none',
          fallbackAmbience
        )
      );
    }

    if (secondHalf.length > 0) {
      const b2 = buildTeil1SplitBlocks(secondHalf, false, false, true, 'SprecherinB', 'SprecherB');
      const raw2 = await synthesizeRawMultiSpeakerPcm(ai, b2.blocks, [
        { speaker: 'Ansager', voice: 'Fenrir' },
        { speaker: 'SprecherinB', voice: 'Zephyr' },
        { speaker: 'SprecherB', voice: 'Charon' },
      ]);
      const slices2 = splitPcmAtBlockBoundaries(
        raw2,
        b2.blocks.map((b) => b.text.length + 12)
      );

      if (slices2) {
        let ptr = 0;
        secondHalf.forEach((item, idx) => {
          const numPcm = postProcessVoiceSegment(slices2[ptr++], 'clean', 'none', 'none');
          const itemRaw = slices2[ptr++];
          appendItemMastered(itemRaw, item, numPcm, repeatCueDry, idx === secondHalf.length - 1);
        });
        if (ptr < slices2.length) {
          pcmParts.push(postProcessVoiceSegment(slices2[ptr], 'clean', 'none', 'none'));
        }
      } else {
        const secondAcoustic = detectAcousticProfile(secondHalf[0]?.situation || '', 1);
        const secondAmbience: AmbienceScene =
          secondAcoustic.acoustic === 'pa'
            ? 'pa'
            : secondAcoustic.acoustic === 'phone'
            ? 'phone'
            : secondAcoustic.acoustic === 'radio'
            ? 'radio'
            : 'none';
        pcmParts.push(createSilencePcm(900));
        pcmParts.push(createChimePcm(secondAcoustic.chime));
        pcmParts.push(createSilencePcm(350));
        pcmParts.push(
          postProcessVoiceSegment(
            raw2,
            secondAcoustic.acoustic,
            secondAcoustic.acoustic === 'pa' ? 'pa' : secondAcoustic.acoustic === 'radio' ? 'radio' : 'none',
            secondAmbience
          )
        );
      }
    }
  } else if (teil.teilNumber === 2) {
    const { acoustic, ambience } = detectTeil2Scene(`${teil.title} ${teil.instruction}`);
    const isMale = teil.audioTranscript.toLowerCase().includes('herr ');
    const vortragText = naturalizeSpokenText(teil.audioTranscript, { mode: 'monologue' });
    const vortragStyle = inferTurnEmotionStyle(
      vortragText,
      'Engaging, articulate German (de-DE) museum guide or presenter speaking naturally at A1 pace with 350-550ms breathing pauses between sentences.',
      'monologue'
    );

    const blocks: MultiSpeakerBlock[] = [
      {
        speaker: 'Ansager',
        text: 'Hören, Teil 2. Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Lesen Sie jetzt die Aufgaben elf bis fünfzehn. Dazu haben Sie sechzig Sekunden Zeit.',
        style: 'Formal, clear, calm official German (de-DE) Goethe-Institut exam narrator.',
      },
      {
        speaker: 'Vortrag',
        text: vortragText,
        style: vortragStyle,
      },
      {
        speaker: 'Ansager',
        text: 'Ende von Teil 2.',
        style: 'Formal German (de-DE) exam narrator.',
      },
    ];

    const raw = await synthesizeRawMultiSpeakerPcm(ai, blocks, [
      { speaker: 'Ansager', voice: 'Fenrir' },
      { speaker: 'Vortrag', voice: isMale ? 'Puck' : 'Kore' },
    ]);
    const slices = splitPcmAtBlockBoundaries(
      raw,
      blocks.map((b) => b.text.length + 12)
    );
    const room: RoomReverbType =
      acoustic === 'pa' ? 'pa' : acoustic === 'radio' ? 'radio' : 'hall';

    if (slices && slices.length === 3) {
      pcmParts.push(postProcessVoiceSegment(slices[0], 'clean', 'none', 'none'));
      pcmParts.push(createTickingCountdownPcm(60000)); // Official 60s Einlesezeit
      pcmParts.push(createChimePcm(acoustic === 'radio' ? 'radio_jingle' : 'exam_chime'));
      pcmParts.push(createSilencePcm(450));
      pcmParts.push(postProcessVoiceSegment(slices[1], acoustic, room, ambience));
      pcmParts.push(createSilencePcm(5000));
      pcmParts.push(postProcessVoiceSegment(slices[2], 'clean', 'none', 'none'));
    } else {
      pcmParts.push(createTickingCountdownPcm(60000));
      pcmParts.push(createChimePcm(acoustic === 'radio' ? 'radio_jingle' : 'exam_chime'));
      pcmParts.push(createSilencePcm(450));
      pcmParts.push(postProcessVoiceSegment(raw, acoustic, room, ambience));
    }
  } else {
    // Teil 3 (1x Everyday Café/Office Dialogue) or Teil 4 (2x 3-Speaker Radio Discussion)
    const isTeil4 = teil.teilNumber === 4;
    const turns = parseDialogueTurns(teil.audioTranscript);
    const isFormalDialogue = /\b(Sie|Ihnen|Ihr|Frau|Herr|Moderator)\b/.test(teil.audioTranscript);

    const distinctNames: string[] = [];
    turns.forEach((t) => {
      if (!distinctNames.includes(t.speakerName)) distinctNames.push(t.speakerName);
    });

    const introText = isTeil4
      ? 'Hören, Teil 4. Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was? Lesen Sie jetzt die Aussagen dreiundzwanzig bis dreißig. Dazu haben Sie dreißig Sekunden Zeit.'
      : 'Hören, Teil 3. Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Lesen Sie jetzt die Aufgaben sechzehn bis zweiundzwanzig. Dazu haben Sie dreißig Sekunden Zeit.';
    const repeatText = 'Sie hören die Diskussion noch einmal.';
    const outroText = isTeil4
      ? 'Ende von Teil 4. Schreiben Sie jetzt Ihre Lösungen auf den Antwortbogen.'
      : 'Ende von Teil 3.';

    const dialogueTurnsBlocks: MultiSpeakerBlock[] = [];
    let speakersConfig: SpeakerVoicePair[];

    if (isTeil4 && distinctNames.length >= 3) {
      const speakerIds = ['Moderator', 'Gast1', 'Gast2'] as const;
      const castMetas = distinctNames.slice(0, 3).map((name, idx) => assignVoiceForSpeaker(name, idx, true));
      speakersConfig = [
        { speaker: 'Moderator', voice: 'Fenrir' },
        { speaker: 'Gast1', voice: castMetas[1].voiceName },
        { speaker: 'Gast2', voice: castMetas[2].voiceName },
      ];
      turns.forEach((turn, idx) => {
        const spIdx = Math.min(2, Math.max(0, distinctNames.indexOf(turn.speakerName)));
        const meta = assignVoiceForSpeaker(turn.speakerName, spIdx, true);
        const spokenText = naturalizeSpokenText(turn.text, {
          mode: 'dialogue',
          turnIndex: idx,
          prevTurnText: idx > 0 ? turns[idx - 1].text : undefined,
          isFirstSpeakerTurn: idx === 0,
          isFormal: true,
        });
        const rateHint =
          idx % 3 === 0
            ? 'Speak smoothly (~0.97x) with thoughtful micro-pauses.'
            : idx % 3 === 1
            ? 'Speak naturally (~1.03x) with animated conversational rhythm.'
            : 'Speak steadily (~1.0x) with natural clause pauses.';
        dialogueTurnsBlocks.push({
          speaker: speakerIds[spIdx],
          text: spokenText,
          style: `${inferTurnEmotionStyle(spokenText, meta.stylePrompt, 'radio')} ${rateHint}`,
        });
      });
    } else {
      const roleAName = 'SprecherA';
      const roleBName = 'SprecherB';
      const metaA = assignVoiceForSpeaker(distinctNames[0] || 'Sprecher A', 0, isTeil4);
      const metaB = assignVoiceForSpeaker(distinctNames[1] || 'Sprecher B', 1, isTeil4);
      const voiceA = metaA.voiceName;
      const voiceB = metaB.voiceName === voiceA ? (voiceA === 'Kore' ? 'Puck' : 'Kore') : metaB.voiceName;

      // Dedicated exam narrator voice ('Ansager': Fenrir) alongside the two conversation voices
      speakersConfig = [
        { speaker: 'Ansager', voice: 'Fenrir' },
        { speaker: roleAName, voice: voiceA },
        { speaker: roleBName, voice: voiceB },
      ];
      turns.forEach((turn, idx) => {
        const spIdx = distinctNames.indexOf(turn.speakerName);
        const isA = spIdx % 2 === 0;
        const meta = isA ? metaA : metaB;
        const spokenText = naturalizeSpokenText(turn.text, {
          mode: 'dialogue',
          turnIndex: idx,
          prevTurnText: idx > 0 ? turns[idx - 1].text : undefined,
          isFirstSpeakerTurn: idx === 0,
          isFormal: isTeil4 || isFormalDialogue,
        });
        const rateHint =
          idx % 3 === 0
            ? 'Speak calmly (~0.96x) with natural breathing pauses.'
            : idx % 3 === 1
            ? 'Speak warmly (~1.03x) like spontaneous everyday conversation.'
            : 'Speak naturally (~1.0x) with clear sentence boundaries.';
        dialogueTurnsBlocks.push({
          speaker: isA ? roleAName : roleBName,
          text: spokenText,
          style: `${inferTurnEmotionStyle(spokenText, meta.stylePrompt, isTeil4 ? 'radio' : 'dialogue')} ${rateHint}`,
        });
      });
    }

    const introSpeaker = speakersConfig[0].speaker;
    const allBlocks: MultiSpeakerBlock[] = [
      {
        speaker: introSpeaker,
        text: introText,
        style: 'Formal, clear, calm official German (de-DE) Goethe-Institut exam narrator.',
      },
      ...(isTeil4
        ? [
            {
              speaker: introSpeaker,
              text: repeatText,
              style: 'Formal, clear, calm official German (de-DE) Goethe-Institut exam narrator.',
            },
          ]
        : []),
      ...dialogueTurnsBlocks,
      {
        speaker: introSpeaker,
        text: outroText,
        style: 'Formal German (de-DE) exam narrator.',
      },
    ];

    let rawAll: Buffer;
    try {
      rawAll = await synthesizeRawMultiSpeakerPcm(ai, allBlocks, speakersConfig);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (speakersConfig.length > 2 && /400|invalid|speaker|2/i.test(msg)) {
        const primaryDialogueSpeaker = speakersConfig[1]?.speaker || speakersConfig[0].speaker;
        const fallbackBlocks: MultiSpeakerBlock[] = allBlocks.map((b) => ({
          ...b,
          speaker:
            b.speaker === 'Ansager'
              ? primaryDialogueSpeaker
              : b.speaker === 'Gast2'
              ? speakersConfig[0].speaker
              : b.speaker,
        }));
        const fallbackSpeakers = isTeil4 ? speakersConfig.slice(0, 2) : speakersConfig.slice(1, 3);
        rawAll = await synthesizeRawMultiSpeakerPcm(ai, fallbackBlocks, fallbackSpeakers);
      } else {
        throw err;
      }
    }

    const dialogueCharTotal = dialogueTurnsBlocks.reduce((acc, b) => acc + b.text.length + 8, 0);
    const expectedWeights = isTeil4
      ? [introText.length + 12, repeatText.length + 12, dialogueCharTotal, outroText.length + 12]
      : [introText.length + 12, dialogueCharTotal, outroText.length + 12];
    const slices = splitPcmAtBlockBoundaries(rawAll, expectedWeights);

    const acoustic: AcousticProfile = isTeil4 ? 'radio' : 'clean';
    const dialogueScene: AmbienceScene = isTeil4
      ? 'radio'
      : detectTeil3Scene(`${teil.title} ${teil.audioTranscript}`);
    const room: RoomReverbType = isTeil4 ? 'radio' : dialogueScene === 'pa' ? 'pa' : 'cafe';

    if (slices && slices.length === expectedWeights.length) {
      let ptr = 0;
      const introPcm = postProcessVoiceSegment(slices[ptr++], 'clean', 'none', 'none');
      const repeatPcm = isTeil4
        ? postProcessVoiceSegment(slices[ptr++], 'clean', 'none', 'none')
        : null;
      const dialoguePcm = postProcessVoiceSegment(slices[ptr++], acoustic, room, dialogueScene);
      const outroPcm = postProcessVoiceSegment(slices[ptr++], 'clean', 'none', 'none');

      pcmParts.push(introPcm);
      pcmParts.push(createTickingCountdownPcm(30000)); // Official 30s Einlesezeit

      if (isTeil4) {
        pcmParts.push(createChimePcm('radio_jingle'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(dialoguePcm);
        pcmParts.push(createSilencePcm(5000)); // 5s pause before repeat announcement
        if (repeatPcm) {
          pcmParts.push(repeatPcm);
          pcmParts.push(createSilencePcm(350));
        }
        pcmParts.push(createChimePcm('radio_jingle'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(dialoguePcm);
        pcmParts.push(createSilencePcm(380));
        pcmParts.push(createChimePcm('radio_jingle_outro'));
        pcmParts.push(createSilencePcm(10000)); // 10s answer pause
      } else {
        pcmParts.push(createChimePcm('exam_chime'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(dialoguePcm);
        pcmParts.push(createSilencePcm(5000));
      }

      pcmParts.push(outroPcm);
    } else {
      const unifiedDialogue = postProcessVoiceSegment(rawAll, acoustic, room, dialogueScene);
      pcmParts.push(createTickingCountdownPcm(30000));
      if (isTeil4) {
        pcmParts.push(createChimePcm('radio_jingle'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(unifiedDialogue);
        pcmParts.push(createSilencePcm(5000));
        pcmParts.push(createChimePcm('radio_jingle'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(unifiedDialogue);
        pcmParts.push(createSilencePcm(380));
        pcmParts.push(createChimePcm('radio_jingle_outro'));
        pcmParts.push(createSilencePcm(10000));
      } else {
        pcmParts.push(createChimePcm('exam_chime'));
        pcmParts.push(createSilencePcm(450));
        pcmParts.push(unifiedDialogue);
        pcmParts.push(createSilencePcm(5000));
      }
    }
  }

  const combinedPcm = Buffer.concat(pcmParts);
  const { mastered, measuredLufs } = applyBroadcastLimiter(combinedPcm);
  return {
    wavBuffer: Buffer.concat([buildWavHeader(mastered.length), mastered]),
    measuredLufs,
  };
}

const serverLufsCache = new Map<string, number>();
const SERVER_WAV_DISK_CACHE_DIR = path.join(__dirname, '.wav-cache');
const SERVER_WAV_DSP_TAG = 'v4';

function getDiskCachePaths(wavCacheKey: string): { wavPath: string; metaPath: string } {
  const hash = createHash('sha256').update(`${SERVER_WAV_DSP_TAG}|${wavCacheKey}`).digest('hex').slice(0, 24);
  return {
    wavPath: path.join(SERVER_WAV_DISK_CACHE_DIR, `${SERVER_WAV_DSP_TAG}_${hash}.wav`),
    metaPath: path.join(SERVER_WAV_DISK_CACHE_DIR, `${SERVER_WAV_DSP_TAG}_${hash}.json`),
  };
}

function readDiskCachedHoerenWav(
  wavCacheKey: string
): { wavBuffer: Buffer; measuredLufs: number } | null {
  try {
    const { wavPath, metaPath } = getDiskCachePaths(wavCacheKey);
    if (!fs.existsSync(wavPath)) return null;
    const wavBuffer = fs.readFileSync(wavPath);
    if (wavBuffer.length < 44) return null;
    let measuredLufs = TARGET_SPEECH_LUFS;
    if (fs.existsSync(metaPath)) {
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as { measuredLufs?: number };
      if (typeof meta.measuredLufs === 'number') {
        measuredLufs = meta.measuredLufs;
      }
    }
    return { wavBuffer, measuredLufs };
  } catch {
    return null;
  }
}

function writeDiskCachedHoerenWav(
  wavCacheKey: string,
  wavBuffer: Buffer,
  measuredLufs: number
): void {
  try {
    fs.mkdirSync(SERVER_WAV_DISK_CACHE_DIR, { recursive: true });
    const { wavPath, metaPath } = getDiskCachePaths(wavCacheKey);
    fs.writeFileSync(wavPath, wavBuffer);
    fs.writeFileSync(metaPath, JSON.stringify({ measuredLufs, cachedAt: Date.now() }));
  } catch {
    // Non-fatal disk cache failure
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/tts/status', (_req, res) => {
    const client = getGeminiClient();
    res.json({
      studioTtsAvailable: Boolean(client),
    });
  });

  app.post('/api/tts/hoeren', async (req, res) => {
    const teil = req.body?.teil as HoerenTeil | undefined;
    if (!teil || typeof teil.audioTranscript !== 'string') {
      res.status(400).json({ error: 'Missing Hören teil payload.' });
      return;
    }

    const wavCacheKey = `${teil.audioFileName}|${teil.teilNumber}|${teil.audioTranscript}`;
    const existingWav = serverWavCache.get(wavCacheKey);
    if (existingWav) {
      const wavName = teil.audioFileName.replace(/\.mp3$/i, '.wav');
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Disposition', `inline; filename="${wavName}"`);
      res.setHeader(
        'X-Mastered-LUFS',
        String(serverLufsCache.get(wavCacheKey) ?? TARGET_SPEECH_LUFS)
      );
      res.setHeader('X-Cache-Status', 'HIT-MEM');
      res.send(existingWav);
      return;
    }

    const diskCached = readDiskCachedHoerenWav(wavCacheKey);
    if (diskCached) {
      serverWavCache.set(wavCacheKey, diskCached.wavBuffer);
      serverLufsCache.set(wavCacheKey, diskCached.measuredLufs);
      const wavName = teil.audioFileName.replace(/\.mp3$/i, '.wav');
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Disposition', `inline; filename="${wavName}"`);
      res.setHeader('X-Mastered-LUFS', String(diskCached.measuredLufs));
      res.setHeader('X-Cache-Status', 'HIT-DISK');
      res.send(diskCached.wavBuffer);
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets to generate studio WAV audio.',
      });
      return;
    }

    try {
      const { wavBuffer, measuredLufs } = await buildStudioHoerenWav(ai, teil);

      if (serverWavCache.size > 25) {
        const oldest = serverWavCache.keys().next().value;
        if (oldest) {
          serverWavCache.delete(oldest);
          serverLufsCache.delete(oldest);
        }
      }
      serverWavCache.set(wavCacheKey, wavBuffer);
      serverLufsCache.set(wavCacheKey, measuredLufs);
      writeDiskCachedHoerenWav(wavCacheKey, wavBuffer, measuredLufs);

      const wavName = teil.audioFileName.replace(/\.mp3$/i, '.wav');
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Disposition', `inline; filename="${wavName}"`);
      res.setHeader('X-Mastered-LUFS', String(measuredLufs));
      res.setHeader('X-Cache-Status', 'MISS');
      res.send(wavBuffer);
    } catch (err: unknown) {
      const rateInfo = parseRateLimitError(err);
      if (rateInfo.isRateLimit) {
        console.warn('Studio TTS rate limit reached:', rateInfo.message);
        res.status(429).json({
          error: `Studio-TTS Rate-Limit erreicht (Free Tier: max. 3 Anfragen/Min.). Bitte in ${rateInfo.retryAfterSec} Sek. erneut versuchen oder sofort mit „Multi-Voice“ abspielen.`,
          retryAfterSeconds: rateInfo.retryAfterSec,
        });
        return;
      }
      console.error('Error generating studio Hören audio:', err);
      res.status(502).json({ error: rateInfo.message });
    }
  });

  app.post('/api/tts/speech', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { trackId, text } = (req.body || {}) as { trackId?: string; text?: string };
    if (!text || typeof text !== 'string' || !text.trim()) {
      res.status(400).json({ error: 'Missing speech text payload.' });
      return;
    }

    const trimmed = text.trim().slice(0, 6000);
    const cacheKey = `speech|${trackId || 'default'}|${trimmed}`;
    const existingWav = serverWavCache.get(cacheKey);
    if (existingWav) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader(
        'X-Mastered-LUFS',
        String(serverLufsCache.get(cacheKey) ?? TARGET_SPEECH_LUFS)
      );
      res.send(existingWav);
      return;
    }

    try {
      const turns = parseDialogueTurns(trimmed);
      const distinctNames: string[] = [];
      turns.forEach((t) => {
        if (!distinctNames.includes(t.speakerName)) distinctNames.push(t.speakerName);
      });

      let rawPcm: Buffer;
      if (distinctNames.length >= 2) {
        const metaA = assignVoiceForSpeaker(distinctNames[0], 0, false);
        const metaB = assignVoiceForSpeaker(distinctNames[1], 1, false);
        const voiceA = metaA.voiceName;
        const voiceB =
          metaB.voiceName === voiceA ? (voiceA === 'Kore' ? 'Puck' : 'Kore') : metaB.voiceName;
        const blocks: MultiSpeakerBlock[] = turns.map((turn, idx) => {
          const isA = distinctNames.indexOf(turn.speakerName) % 2 === 0;
          const meta = isA ? metaA : metaB;
          const spoken = naturalizeSpokenText(turn.text, {
            mode: 'dialogue',
            turnIndex: idx,
            prevTurnText: idx > 0 ? turns[idx - 1].text : undefined,
            isFirstSpeakerTurn: idx === 0,
          });
          return {
            speaker: isA ? 'SprecherA' : 'SprecherB',
            text: spoken,
            style: inferTurnEmotionStyle(spoken, meta.stylePrompt, 'dialogue'),
          };
        });
        rawPcm = await synthesizeRawMultiSpeakerPcm(ai, blocks, [
          { speaker: 'SprecherA', voice: voiceA },
          { speaker: 'SprecherB', voice: voiceB },
        ]);
      } else {
        const spoken = naturalizeSpokenText(trimmed, { mode: 'monologue' });
        rawPcm = await synthesizeRawMultiSpeakerPcm(
          ai,
          [
            {
              speaker: 'Sprecher',
              text: spoken,
              style: inferTurnEmotionStyle(
                spoken,
                'Natural, articulate German A1 candidate speaking clearly and warmly.',
                'monologue'
              ),
            },
          ],
          [
            { speaker: 'Sprecher', voice: 'Kore' },
            { speaker: 'Prüfer', voice: 'Charon' },
          ]
        );
      }

      const processed = postProcessVoiceSegment(rawPcm, 'clean', 'cafe', 'none');
      const { mastered, measuredLufs } = applyBroadcastLimiter(processed);
      const wavBuffer = Buffer.concat([buildWavHeader(mastered.length), mastered]);

      if (serverWavCache.size > 25) {
        const oldest = serverWavCache.keys().next().value;
        if (oldest) {
          serverWavCache.delete(oldest);
          serverLufsCache.delete(oldest);
        }
      }
      serverWavCache.set(cacheKey, wavBuffer);
      serverLufsCache.set(cacheKey, measuredLufs);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-Mastered-LUFS', String(measuredLufs));
      res.send(wavBuffer);
    } catch (err: unknown) {
      const rateInfo = parseRateLimitError(err);
      if (rateInfo.isRateLimit) {
        res.status(429).json({
          error: `Studio-TTS Rate-Limit erreicht (${rateInfo.retryAfterSec}s).`,
          retryAfterSeconds: rateInfo.retryAfterSec,
        });
        return;
      }
      console.error('Error generating studio speech audio:', err);
      res.status(502).json({ error: rateInfo.message });
    }
  });

  app.post('/api/gemini/evaluate-sprechen', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { teilTitle, instruction, userSpokenText } = req.body || {};
    if (!teilTitle || !userSpokenText) {
      res.status(400).json({ error: 'Missing required evaluation fields.' });
      return;
    }

    const prompt = `
Du bist ein offizieller Goethe / ÖSD A1 Prüfer für das Modul SPRECHEN.
Bewerte die folgende mündliche Äußerung eines Kandidaten (Transkript) auf A1-Niveau:

Prüfungsteil: ${teilTitle}
Aufgabenstellung: ${instruction || ''}

Kandidatenäußerung:
${userSpokenText}

Antworte als reines JSON-Objekt mit den Feldern:
{
  "score": number (0-100),
  "maxScore": 100,
  "percentage": number (0-100),
  "cefrGrade": string,
  "overallComment": string,
  "criterionFeedback": [{ "name": string, "score": string, "commentary": string }],
  "errorCorrections": [{ "originalText": string, "correctedText": string, "explanation": string }],
  "suggestionsForImprovement": [string]
}
`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });
      res.json({ text: response.text || '{}' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Evaluation request failed';
      console.error('Gemini evaluate-sprechen error:', err);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/gemini/replicate-format', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { sampleText } = req.body || {};
    if (!sampleText) {
      res.status(400).json({ error: 'Missing sampleText input.' });
      return;
    }

    const prompt = `
Du bist ein Experte für die Erstellung von A1 Deutsch Sprachprüfungen (Goethe-Zertifikat A1 / ÖSD Zertifikat A1).
Analysiere das folgende Prüfungsbeispiel und repliziere das Format für einen NEUEN, vollständigen A1 Sprechen Prüfungssatz:

Muster / Eingabe:
${sampleText}

Erstelle einen neuen A1 Prüfungssatz (Modul Sprechen — Goethe oder ÖSD A1) nach offiziellem Muster:
- Thema und Seriennummer
- Teil 1 / Aufgabe 1: Sich vorstellen & Kontaktaufnahme
- Teil 2 / Aufgabe 2: Um Informationen bitten / Über ein Bild oder Thema sprechen
- Teil 3 / Aufgabe 3: Bitten formulieren oder gemeinsam etwas planen
- Vollständige Musterdialoge (Deutsch & Englisch)
Formatiere klar und übersichtlich mit Abschnitten.
`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
      });
      res.json({ text: response.text || '' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Format replication failed';
      console.error('Gemini replicate-format error:', err);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/gemini/generate-exam-set', async (req, res) => {
    const ai = getStandardGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const {
      themePrompt = 'Alltag, Reisen & Einkaufen',
      visualMode = 'SMART_PHOTOS',
      setNumberHint = 4,
      photoCatalog = [],
    } = (req.body || {}) as {
      themePrompt?: string;
      visualMode?: 'SMART_PHOTOS' | 'AI_ILLUSTRATED';
      setNumberHint?: number;
      photoCatalog?: Array<{ id: string; titleDe: string; descriptionForPrompt: string }>;
    };

    const catalogText =
      Array.isArray(photoCatalog) && photoCatalog.length > 0
        ? photoCatalog
            .map((p) => `- id: "${p.id}" | "${p.titleDe}" | Visual details: ${p.descriptionForPrompt}`)
            .join('\n')
        : '';

    const visualInstructions =
      visualMode === 'AI_ILLUSTRATED'
        ? `
VISUAL SCENE MODE: AI_ILLUSTRATED (Bespoke 4:3 Vector Illustrations)
- For each of the 3 Aufgabe 2 pictures AND for Aufgabe 3 roleplay picture, generate clean, rich, flat-editorial 4:3 SVG illustration markup in \`svgMarkup\` (\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">...</svg>\`).
- Draw detailed interiors/exteriors (walls, counters, tables, shelves, trees, buildings, furniture, props) using warm harmonious colors, subtle shadows/gradients, and 2–4 clearly distinguishable human figures (different heights, hair colors, clothing colors matching your 4-question descriptions!).
- Strictly NO <script>, NO event handlers, NO text labels/answers inside the SVG photos (zero spoilers). Keep SVG crisp, valid XML, < 6000 chars each.
- Your 4-question answers (\`answerDe\` / \`answerEn\`) MUST accurately describe the exact objects, people count, clothes, hair, and actions drawn in each picture!
- For \`selectedPhotoId\`, pick the closest fallback id from the catalog just in case.`
        : `
VISUAL SCENE MODE: SMART_PHOTOS (Curated 4:3 Photorealistic Scenes)
- Choose 3 DISTINCT \`selectedPhotoId\` values from the catalog below that best fit the requested theme "${themePrompt}" (vary selection cleanly, e.g. pick complementary everyday scenes).
- IMPORTANT: Write \`answerDe\` and \`answerEn\` so every single detail (what objects are visible, how many people, clothing, hair, location, what they are doing) ACCURATELY matches the "Visual details" of the chosen photo ID!
- Set \`svgMarkup\` to an empty string "".
- For Aufgabe 3, pick \`aufgabe3SelectedPhotoId\` equal to Picture 1's \`selectedPhotoId\` (or the best everyday service scene among your 3 chosen scenes) and write a brand-new realistic 18–22 line A1 roleplay dialogue specifically set in that photo!

AVAILABLE 4:3 PHOTO CATALOG:
${catalogText}`;

    const prompt = `
Du bist ein leitender Prüfungsautor für das offizielle **ÖSD Zertifikat A1 — Modul Sprechen**.
Erstelle einen brandneuen, vollständigen ÖSD A1 Prüfungssatz (Satz ${setNumberHint}), der EXAKT wie Satz 1 aufgebaut ist!

GEWÜNSCHTES THEMA / SZENARIO DES NUTZERS:
"${String(themePrompt).slice(0, 400)}"

STRUKTURVORGABEN (EXAKT WIE SATZ 1):
1. Metadaten:
   - \`titleDe\`: z.B. "ÖSD A1 Satz ${setNumberHint}: ..." (kurz & prägnant, wie "ÖSD A1 Satz 1: Sich vorstellen, Situationen beschreiben & ...")
   - \`themeSummaryDe\`: Kurze Zusammenfassung der 3 Aufgaben für die Karte.
2. Aufgabe 1 | Über etwas sprechen (sich vorstellen):
   - \`aufgabe1Topics\`: Genau 6 kurze deutsche A1-Themenblasen-Beschriftungen (1–3 Wörter, z.B. "Familie?", "Am Abend ...", "Mein Hobby ...", "Einkaufen?", "Sprachen?", "Wochenende?").
   - \`aufgabe1UsefulPhrases\`: 5 kurze deutsche A1-Mustersätze passend zu den Blasen.
   - \`aufgabe1UsefulPhrasesEn\`: 5 exakte englische Übersetzungen in der gleichen Reihenfolge wie \`aufgabe1UsefulPhrases\`.
   - \`aufgabe1SampleDe\`: 5–6 ausformulierte Blöcke im exakten Format:
     "• Thema?:\nAntwort in 2-3 einfachen A1-Sätzen.\n\n• Thema 2:\n..."
   - \`aufgabe1SampleEn\`: Vollständige englische Übersetzung im gleichen Blockformat.
3. Aufgabe 2 | Über etwas sprechen (Situationen beschreiben):
   - \`aufgabe2Pictures\`: GENAU 3 Bildobjekte (Bild 1, Bild 2, Bild 3).
   - Jedes Bild braucht \`answerDe\` im EXAKTEN Format:
     "Bild 1 (Kurztitel):\n1. Was sehen Sie? ...\n2. Wie viele Personen sehen Sie? ...\n3. Wo sind diese Personen? ...\n4. Was machen diese Personen? ..."
     (bei Bild 2 mit "Bild 2 (...):" und bei Bild 3 mit "Bild 3 (...):" beginnen!)
   - Jedes Bild braucht \`answerEn\` im EXAKTEN Format:
     "Picture 1 (Short Title):\n1. What do you see? ...\n2. How many people do you see? ...\n3. Where are these people? ...\n4. What are these people doing? ..."
   - \`aufgabe2UsefulPhrases\`: 4 nützliche Redemittel auf Deutsch zur Bildbeschreibung.
   - \`aufgabe2UsefulPhrasesEn\`: 4 exakte englische Übersetzungen in der gleichen Reihenfolge wie \`aufgabe2UsefulPhrases\`.
4. Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen):
   - Rollenspiel passend zur Alltagssituation von Aufgabe 3 (\`aufgabe3SelectedPhotoId\` + ggf. \`aufgabe3SvgMarkup\`).
   - \`aufgabe3UsefulPhrases\`: 5 nützliche A1-Sätze für diese Alltagssituation.
   - \`aufgabe3UsefulPhrasesEn\`: 5 exakte englische Übersetzungen in der gleichen Reihenfolge wie \`aufgabe3UsefulPhrases\`.
   - \`aufgabe3DialogueDe\`: Authentischer 16–22 Zeilen Dialog, jede Zeile beginnt mit "Examiner: " oder "Student: " (inkl. erster Frage "Examiner: Welche Person möchten Sie sein?\nStudent: ...", Begrüßung, Hauptanliegen, Preis/Zeit/Termin, Namen buchstabieren, Telefonnummer, Verabschiedung).
   - \`aufgabe3DialogueEn\`: Exakte englische Zeilenübersetzung ("Examiner: ...\nStudent: ...").

${visualInstructions}
`;

    try {
      const response = await withRateLimitRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                titleDe: { type: Type.STRING },
                themeSummaryDe: { type: Type.STRING },
                aufgabe1Topics: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe1UsefulPhrases: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe1UsefulPhrasesEn: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe1SampleDe: { type: Type.STRING },
                aufgabe1SampleEn: { type: Type.STRING },
                aufgabe2UsefulPhrases: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe2UsefulPhrasesEn: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe2Pictures: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      number: { type: Type.INTEGER },
                      selectedPhotoId: { type: Type.STRING },
                      titleDe: { type: Type.STRING },
                      titleEn: { type: Type.STRING },
                      svgMarkup: { type: Type.STRING },
                      answerDe: { type: Type.STRING },
                      answerEn: { type: Type.STRING },
                    },
                    required: [
                      'number',
                      'selectedPhotoId',
                      'titleDe',
                      'titleEn',
                      'answerDe',
                      'answerEn',
                    ],
                  },
                },
                aufgabe3SelectedPhotoId: { type: Type.STRING },
                aufgabe3TitleDe: { type: Type.STRING },
                aufgabe3SvgMarkup: { type: Type.STRING },
                aufgabe3UsefulPhrases: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe3UsefulPhrasesEn: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                aufgabe3DialogueDe: { type: Type.STRING },
                aufgabe3DialogueEn: { type: Type.STRING },
              },
              required: [
                'titleDe',
                'themeSummaryDe',
                'aufgabe1Topics',
                'aufgabe1UsefulPhrases',
                'aufgabe1UsefulPhrasesEn',
                'aufgabe1SampleDe',
                'aufgabe1SampleEn',
                'aufgabe2UsefulPhrases',
                'aufgabe2UsefulPhrasesEn',
                'aufgabe2Pictures',
                'aufgabe3SelectedPhotoId',
                'aufgabe3TitleDe',
                'aufgabe3UsefulPhrases',
                'aufgabe3UsefulPhrasesEn',
                'aufgabe3DialogueDe',
                'aufgabe3DialogueEn',
              ],
            },
          },
        })
      );

      const rawText = (response.text || '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Gemini returned an empty response while generating the exam.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ examData: parsed });
    } catch (err: unknown) {
      const rateInfo = parseRateLimitError(err);
      if (rateInfo.isRateLimit) {
        res.status(429).json({
          error: `Gemini rate limit reached. Please retry in ${rateInfo.retryAfterSec}s.`,
        });
        return;
      }
      const message = err instanceof Error ? err.message : 'Exam generation failed';
      console.error('Gemini generate-exam-set error:', err);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

if (process.env.SKIP_SERVER_LISTEN !== '1') {
  startServer();
}
