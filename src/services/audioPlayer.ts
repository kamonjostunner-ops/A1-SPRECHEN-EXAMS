import { DownloadResult } from '../types/exam';
import {
  AmbienceScene,
  AudioSequenceSegment,
  ChimeType,
  SpeechSegment,
  buildDialogueOrTextSequence,
} from './hoerenAudioDirector';

export type AudioEngineMode = 'instant' | 'studio';

export class StudioRateLimitError extends Error {
  public readonly retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds: number = 20) {
    super(message);
    this.name = 'StudioRateLimitError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export interface AudioPlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  isInPause: boolean;
  trackId: string | null;
  isGeneratingStudio: boolean;
  currentStageLabel: string | null;
  currentSpeakerLabel: string | null;
  ambienceScene: AmbienceScene;
  progressPct: number;
  currentTimeSec: number;
  durationSec: number;
  canSeek: boolean;
  activeEngine: AudioEngineMode;
  masteringBadge: string | null;
  loopStartSec: number | null;
  loopEndSec: number | null;
  isCachedHit: boolean;
  errorMessage: string | null;
}

const INITIAL_STATE: AudioPlayerState = {
  isPlaying: false,
  isPaused: false,
  isInPause: false,
  trackId: null,
  isGeneratingStudio: false,
  currentStageLabel: null,
  currentSpeakerLabel: null,
  ambienceScene: 'none',
  progressPct: 0,
  currentTimeSec: 0,
  durationSec: 0,
  canSeek: false,
  activeEngine: 'instant',
  masteringBadge: null,
  loopStartSec: null,
  loopEndSec: null,
  isCachedHit: false,
  errorMessage: null,
};

const FEMALE_VOICE_HINTS = [
  'anna',
  'helena',
  'hedda',
  'katja',
  'petra',
  'vicki',
  'marlene',
  'claudia',
  'sarah',
  'julia',
  'female',
  'frau',
  'amelie',
  'siri voice 1',
];

const MALE_VOICE_HINTS = [
  'stefan',
  'markus',
  'martin',
  'daniel',
  'yannick',
  'hans',
  'conrad',
  'florian',
  'killian',
  'male',
  'herr',
  'viktor',
];

export class WebAudioPlayer {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private currentAudioEl: HTMLAudioElement | null = null;
  private currentAudioObjectUrl: string | null = null;
  private wavAudioBuffer: AudioBuffer | null = null;
  private wavBufferSource: AudioBufferSourceNode | null = null;
  private wavStartCtxTime: number = 0;
  private wavOffsetSec: number = 0;
  private wavDurationSec: number = 0;
  private wavProgressTimerId: ReturnType<typeof setInterval> | null = null;
  private audioCtx: AudioContext | null = null;
  private activeTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private activePauseIntervalId: ReturnType<typeof setInterval> | null = null;
  private activePauseResolver: (() => void) | null = null;
  private runToken: number = 0;

  // Browser sequence cursor state for Forward / Rewind / Scrubbing
  private activeSequence: AudioSequenceSegment[] | null = null;
  private activeSegmentIndex: number = 0;

  // Real-time Web Audio Ambience + Auto-Ducking + Master Broadcast Limiter nodes
  private ambienceSource: AudioBufferSourceNode | null = null;
  private ambienceFilter: BiquadFilterNode | null = null;
  private ambienceGain: GainNode | null = null;
  private masterBusInput: GainNode | null = null;
  private paConvolver: ConvolverNode | null = null;
  private readonly CURRENT_STUDIO_DSP_VERSION = 4;

  private playbackSpeed: number = 1.0;
  private state: AudioPlayerState = { ...INITIAL_STATE };
  private wavBlobCache: Map<string, { blob: Blob; masteredLufs: string | null }> = new Map();
  private studioStatusCache: boolean | null = null;
  private loopMonitorId: ReturnType<typeof setInterval> | null = null;

  private legacyListeners: Set<(isPlaying: boolean, trackId: string | null) => void> = new Set();
  private statusListeners: Set<(state: AudioPlayerState) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.synth.getVoices();
    }
  }

  public subscribe(listener: (isPlaying: boolean, trackId: string | null) => void): () => void {
    this.legacyListeners.add(listener);
    listener(this.state.isPlaying, this.state.trackId);
    return () => {
      this.legacyListeners.delete(listener);
    };
  }

  public subscribeStatus(listener: (state: AudioPlayerState) => void): () => void {
    this.statusListeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  private setState(patch: Partial<AudioPlayerState>): void {
    this.state = { ...this.state, ...patch };
    const snapshot = { ...this.state };
    this.legacyListeners.forEach((fn) => fn(snapshot.isPlaying, snapshot.trackId));
    this.statusListeners.forEach((fn) => fn(snapshot));
  }

  public getState(): AudioPlayerState {
    return { ...this.state };
  }

  public clearError(): void {
    if (this.state.errorMessage) {
      this.setState({ errorMessage: null });
    }
  }

  public async checkStudioTtsAvailability(): Promise<boolean> {
    if (this.studioStatusCache === true) {
      return true;
    }
    try {
      const res = await fetch('/api/tts/status');
      if (!res.ok) {
        this.studioStatusCache = false;
        return false;
      }
      const data = await res.json();
      const available = Boolean(data?.studioTtsAvailable);
      this.studioStatusCache = available;
      return available;
    } catch {
      this.studioStatusCache = false;
      return false;
    }
  }

  public setSpeed(speed: number): void {
    if (this.wavBufferSource && this.audioCtx && this.state.isPlaying && !this.state.isPaused) {
      this.wavOffsetSec = this.getWebAudioCurrentTimeSec();
      this.wavStartCtxTime = this.audioCtx.currentTime;
      this.wavBufferSource.playbackRate.setValueAtTime(speed, this.audioCtx.currentTime);
    }
    this.playbackSpeed = speed;
    if (this.currentAudioEl && !this.currentAudioEl.paused) {
      this.currentAudioEl.playbackRate = speed;
    }
    if (this.currentUtterance && this.state.isPlaying) {
      this.currentUtterance.rate = speed;
    }
  }

  public getSpeed(): number {
    return this.playbackSpeed;
  }

  public isPlaying(): boolean {
    return this.state.isPlaying;
  }

  public getCurrentTrackId(): string | null {
    return this.state.trackId;
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  /**
   * Master Broadcast Bus (highpass + dynamics compressor limiter) to keep Web Audio
   * chimes and scene ambience consistently leveled without clipping.
   */
  private getMasterBus(ctx: AudioContext): AudioNode {
    if (this.masterBusInput) {
      return this.masterBusInput;
    }
    const input = ctx.createGain();
    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(75, ctx.currentTime);

    const deEssSmooth = ctx.createBiquadFilter();
    deEssSmooth.type = 'peaking';
    deEssSmooth.frequency.setValueAtTime(6800, ctx.currentTime);
    deEssSmooth.Q.setValueAtTime(1.1, ctx.currentTime);
    deEssSmooth.gain.setValueAtTime(-1.5, ctx.currentTime);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.knee.setValueAtTime(10, ctx.currentTime);
    compressor.ratio.setValueAtTime(5, ctx.currentTime);
    compressor.attack.setValueAtTime(0.004, ctx.currentTime);
    compressor.release.setValueAtTime(0.14, ctx.currentTime);

    const outputGain = ctx.createGain();
    outputGain.gain.setValueAtTime(0.95, ctx.currentTime);

    input.connect(highpass);
    highpass.connect(deEssSmooth);
    deEssSmooth.connect(compressor);
    compressor.connect(outputGain);
    outputGain.connect(ctx.destination);

    this.masterBusInput = input;
    return input;
  }

  /**
   * Starts or updates subtle real-time Web Audio background ambience and
   * smoothly ducks gain beneath spoken voices.
   */
  private updateAmbience(scene: AmbienceScene, isVoiceActive: boolean): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    if (scene === 'none') {
      if (this.ambienceGain) {
        const now = ctx.currentTime;
        this.ambienceGain.gain.cancelScheduledValues(now);
        this.ambienceGain.gain.setValueAtTime(this.ambienceGain.gain.value, now);
        this.ambienceGain.gain.linearRampToValueAtTime(0, now + 0.16);
      }
      return;
    }

    if (!this.ambienceSource || !this.ambienceFilter || !this.ambienceGain) {
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 4; // 4-second seamless ambient loop
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        let sample = (b0 + b1 + b2) * 0.4;

        // Subtle distant ceramic cup clink around 2.1s (lowpassed smoothly by cafe filter)
        const foleyStart = Math.floor(sampleRate * 2.1);
        if (i >= foleyStart && i < foleyStart + Math.floor(sampleRate * 0.08)) {
          const lt = (i - foleyStart) / sampleRate;
          const clinkEnv = Math.exp(-lt * 48) * Math.min(1, lt / 0.002);
          sample += (Math.sin(2 * Math.PI * 1950 * lt) * 0.018 + Math.sin(2 * Math.PI * 3120 * lt) * 0.012) * clinkEnv;
        }
        data[i] = sample;
      }
      // Crossfade loop ends smoothly
      const fadeSamples = Math.floor(sampleRate * 0.15);
      for (let i = 0; i < fadeSamples; i++) {
        const k = i / fadeSamples;
        data[i] = data[i] * k + data[length - fadeSamples + i] * (1 - k);
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.getMasterBus(ctx));
      source.start();

      this.ambienceSource = source;
      this.ambienceFilter = filter;
      this.ambienceGain = gain;
    }

    const now = ctx.currentTime;
    const filter = this.ambienceFilter;
    const gain = this.ambienceGain;

    if (scene === 'pa') {
      // Warm distant station/concourse murmur without harsh hiss
      filter.type = 'lowpass';
      filter.frequency.setTargetAtTime(660, now, 0.1);
      filter.Q.setTargetAtTime(0.65, now, 0.1);
    } else if (scene === 'phone') {
      filter.type = 'bandpass';
      filter.frequency.setTargetAtTime(1450, now, 0.1);
      filter.Q.setTargetAtTime(1.4, now, 0.1);
    } else if (scene === 'cafe') {
      filter.type = 'lowpass';
      filter.frequency.setTargetAtTime(720, now, 0.1);
      filter.Q.setTargetAtTime(0.7, now, 0.1);
    } else if (scene === 'hall') {
      filter.type = 'lowpass';
      filter.frequency.setTargetAtTime(480, now, 0.1);
      filter.Q.setTargetAtTime(0.5, now, 0.1);
    } else {
      // radio studio
      filter.type = 'lowpass';
      filter.frequency.setTargetAtTime(950, now, 0.1);
      filter.Q.setTargetAtTime(0.5, now, 0.1);
    }

    const baseGain =
      scene === 'cafe'
        ? 0.065
        : scene === 'pa'
        ? 0.052
        : scene === 'hall'
        ? 0.036
        : scene === 'phone'
        ? 0.025
        : 0.015; // radio

    // Duck smoothly down to 28% whenever voice is actively speaking
    const targetGain = isVoiceActive ? baseGain * 0.28 : baseGain;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(targetGain, now + 0.18);
  }

  private stopAmbienceImmediately(): void {
    if (this.ambienceSource) {
      try {
        this.ambienceSource.stop();
        this.ambienceSource.disconnect();
      } catch {
        // ignore if already stopped
      }
      this.ambienceSource = null;
    }
    if (this.ambienceFilter) {
      this.ambienceFilter.disconnect();
      this.ambienceFilter = null;
    }
    if (this.ambienceGain) {
      this.ambienceGain.disconnect();
      this.ambienceGain = null;
    }
  }

  private getPaHallConvolver(ctx: AudioContext): ConvolverNode {
    if (this.paConvolver) {
      return this.paConvolver;
    }
    const sampleRate = ctx.sampleRate;
    const durationSec = 0.52;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(1, length, sampleRate);
    const data = impulse.getChannelData(0);

    // Sparse early reflections + smooth diffuse station/hall decay tail
    const taps = [0.018, 0.036, 0.059, 0.088];
    taps.forEach((sec, idx) => {
      const pos = Math.min(length - 1, Math.floor(sec * sampleRate));
      data[pos] += 0.45 * Math.pow(0.72, idx);
    });
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      data[i] += lp * Math.exp(-t * 7.8) * 0.35;
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    this.paConvolver = convolver;
    return convolver;
  }

  private playWebAudioChime(chime: ChimeType, token: number): Promise<void> {
    return new Promise((resolve) => {
      if (token !== this.runToken) {
        resolve();
        return;
      }
      const ctx = this.getAudioContext();
      if (!ctx) {
        this.waitMs(450, token).then(resolve);
        return;
      }

      const now = ctx.currentTime;
      const masterBus = this.getMasterBus(ctx);

      const scheduleBellTone = (
        freq: number,
        startOffset: number,
        duration: number,
        gainPeak: number,
        dest: AudioNode = masterBus
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.linearRampToValueAtTime(gainPeak, now + startOffset + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0004, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.03);
      };

      const scheduleGatedTone = (
        freq: number,
        startOffset: number,
        duration: number,
        gainLevel: number,
        dest: AudioNode = masterBus
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.linearRampToValueAtTime(gainLevel, now + startOffset + 0.008);
        gain.gain.setValueAtTime(gainLevel, now + Math.max(startOffset + 0.01, startOffset + duration - 0.012));
        gain.gain.linearRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      let totalMs = 750;
      if (chime === 'pa_ding_dong') {
        // PA speaker bandpass (300 Hz - 3.4 kHz + 1.45 kHz horn presence) + faint hall reverb
        const paInput = ctx.createGain();
        const hpf = ctx.createBiquadFilter();
        hpf.type = 'highpass';
        hpf.frequency.setValueAtTime(300, now);
        hpf.Q.setValueAtTime(Math.SQRT1_2, now);

        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(3400, now);
        lpf.Q.setValueAtTime(Math.SQRT1_2, now);

        const hornPeak = ctx.createBiquadFilter();
        hornPeak.type = 'peaking';
        hornPeak.frequency.setValueAtTime(1450, now);
        hornPeak.Q.setValueAtTime(1.1, now);
        hornPeak.gain.setValueAtTime(2.5, now);

        const dryGain = ctx.createGain();
        dryGain.gain.setValueAtTime(0.84, now);
        const wetGain = ctx.createGain();
        wetGain.gain.setValueAtTime(0.28, now);

        paInput.connect(hpf);
        hpf.connect(lpf);
        lpf.connect(hornPeak);
        hornPeak.connect(dryGain);
        dryGain.connect(masterBus);

        const convolver = this.getPaHallConvolver(ctx);
        hornPeak.connect(wetGain);
        wetGain.connect(convolver);
        convolver.connect(masterBus);

        scheduleBellTone(659.25, 0.02, 0.44, 0.16, paInput);
        scheduleBellTone(1318.5, 0.02, 0.3, 0.04, paInput);
        scheduleBellTone(523.25, 0.32, 0.64, 0.18, paInput);
        scheduleBellTone(1046.5, 0.32, 0.46, 0.04, paInput);
        totalMs = 1080;
      } else if (chime === 'voicemail_beep' || chime === 'voicemail_beep_short') {
        // Telephone bandpass (300 Hz - 3.4 kHz)
        const phoneInput = ctx.createGain();
        const hpf = ctx.createBiquadFilter();
        hpf.type = 'highpass';
        hpf.frequency.setValueAtTime(300, now);
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(3400, now);
        phoneInput.connect(hpf);
        hpf.connect(lpf);
        lpf.connect(masterBus);

        if (chime === 'voicemail_beep') {
          // 425 Hz German telephone ring/dial pulse + classic steady 1000 Hz voicemail Beep
          scheduleGatedTone(425, 0.04, 0.2, 0.085, phoneInput);
          scheduleGatedTone(425, 0.34, 0.2, 0.085, phoneInput);
          scheduleGatedTone(1000, 0.72, 0.42, 0.14, phoneInput);
          totalMs = 1220;
        } else {
          // Short steady voicemail beep for 2nd pass
          scheduleGatedTone(1000, 0.04, 0.38, 0.14, phoneInput);
          totalMs = 500;
        }
      } else if (chime === 'radio_jingle') {
        // Soft studio intro jingle sting
        scheduleBellTone(261.63, 0.02, 0.85, 0.055);
        scheduleBellTone(523.25, 0.03, 0.24, 0.11);
        scheduleBellTone(659.25, 0.18, 0.24, 0.12);
        scheduleBellTone(783.99, 0.33, 0.28, 0.14);
        scheduleBellTone(1046.5, 0.48, 0.52, 0.13);
        totalMs = 1040;
      } else if (chime === 'radio_jingle_outro') {
        // Soft studio outro jingle sting
        scheduleBellTone(261.63, 0.02, 0.88, 0.055);
        scheduleBellTone(783.99, 0.03, 0.24, 0.12);
        scheduleBellTone(659.25, 0.19, 0.24, 0.11);
        scheduleBellTone(523.25, 0.35, 0.56, 0.14);
        totalMs = 1000;
      } else {
        scheduleBellTone(587.33, 0.03, 0.42, 0.13);
        scheduleBellTone(880.0, 0.22, 0.46, 0.10);
        totalMs = 740;
      }

      this.waitMs(totalMs, token).then(resolve);
    });
  }

  private playSubtleClockTick(isFinalThree: boolean): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isFinalThree ? 1180 : 920, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isFinalThree ? 0.032 : 0.018, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0002, now + 0.022);
    osc.connect(gain);
    gain.connect(this.getMasterBus(ctx));
    osc.start(now);
    osc.stop(now + 0.03);
  }

  public skipCurrentPause(): void {
    if (this.activeTimeoutId) {
      clearTimeout(this.activeTimeoutId);
      this.activeTimeoutId = null;
    }
    if (this.activePauseIntervalId) {
      clearInterval(this.activePauseIntervalId);
      this.activePauseIntervalId = null;
    }
    this.setState({ isInPause: false, isPaused: false });
    if (this.activePauseResolver) {
      const resolve = this.activePauseResolver;
      this.activePauseResolver = null;
      resolve();
    }
  }

  private waitPauseWithCountdown(
    durationMs: number,
    token: number,
    baseLabel?: string,
    tick?: boolean
  ): Promise<void> {
    if (durationMs < 2000 && !tick) {
      return this.waitMs(durationMs, token);
    }

    return new Promise((resolve) => {
      if (token !== this.runToken) {
        resolve();
        return;
      }

      const speedDiv = Math.max(0.7, this.playbackSpeed);
      let remainingMs = Math.max(500, Math.round(durationMs / speedDiv));
      let lastDisplayedSec = Math.ceil(remainingMs / 1000);

      const updateLabel = (secLeft: number) => {
        if (!baseLabel) return;
        const mm = String(Math.floor(secLeft / 60)).padStart(2, '0');
        const ss = String(secLeft % 60).padStart(2, '0');
        this.setState({
          isInPause: true,
          currentStageLabel: `${baseLabel} · ${mm}:${ss}`,
          currentSpeakerLabel: tick ? 'Einlesezeit' : 'Pause',
        });
      };

      updateLabel(lastDisplayedSec);
      if (tick) {
        this.playSubtleClockTick(lastDisplayedSec <= 3);
      }

      const finish = () => {
        if (this.activePauseIntervalId) {
          clearInterval(this.activePauseIntervalId);
          this.activePauseIntervalId = null;
        }
        this.activePauseResolver = null;
        this.setState({ isInPause: false });
        resolve();
      };

      this.activePauseResolver = finish;
      this.activePauseIntervalId = setInterval(() => {
        if (token !== this.runToken) {
          finish();
          return;
        }
        if (this.state.isPaused) {
          return;
        }
        remainingMs -= 250;
        if (remainingMs <= 0) {
          finish();
          return;
        }
        const curSec = Math.ceil(remainingMs / 1000);
        if (curSec !== lastDisplayedSec) {
          lastDisplayedSec = curSec;
          updateLabel(curSec);
          if (tick) {
            this.playSubtleClockTick(curSec <= 3);
          }
        }
      }, 250);
    });
  }

  private waitMs(durationMs: number, token: number): Promise<void> {
    return new Promise((resolve) => {
      if (token !== this.runToken) {
        resolve();
        return;
      }
      const scaled = Math.max(120, Math.round(durationMs / Math.max(0.7, this.playbackSpeed)));
      this.activePauseResolver = () => {
        this.activePauseResolver = null;
        resolve();
      };
      this.activeTimeoutId = setTimeout(() => {
        this.activeTimeoutId = null;
        this.activePauseResolver = null;
        resolve();
      }, scaled);
    });
  }

  private async getLoadedGermanVoices(): Promise<SpeechSynthesisVoice[]> {
    const synth = this.synth;
    if (!synth) return [];
    let voices = synth.getVoices();
    if (voices.length === 0) {
      voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          resolve(synth.getVoices());
        };
        const timer = setTimeout(finish, 350);
        const prev = synth.onvoiceschanged;
        synth.onvoiceschanged = (ev) => {
          clearTimeout(timer);
          if (typeof prev === 'function') prev.call(synth, ev);
          finish();
        };
      });
    }
    const germanVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
    const pool = germanVoices.length > 0 ? germanVoices : voices;

    const scoreVoice = (v: SpeechSynthesisVoice): number => {
      const name = v.name.toLowerCase();
      let score = 0;
      if (/natural|neural|online|wavenet|studio/.test(name)) score += 60;
      if (/enhanced|premium|siri/.test(name)) score += 45;
      if (/google deutsch|microsoft katja|microsoft conrad|microsoft amala|anna|martin|helena|stefan/.test(name)) {
        score += 30;
      }
      if (!v.localService) score += 20;
      if (v.lang.toLowerCase() === 'de-de' || v.lang.toLowerCase() === 'de-at') score += 10;
      if (/espeak|compact|pico|festival/.test(name)) score -= 50;
      return score;
    };

    return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a));
  }

  private selectVoiceAndProsody(
    voices: SpeechSynthesisVoice[],
    seg: SpeechSegment
  ): { voice: SpeechSynthesisVoice | null; pitch: number; rate: number; volume: number } {
    const baseRate = this.playbackSpeed;
    const preferAustrian = /austrian|viennese|ösd/i.test(seg.stylePrompt);
    const regionalPool = preferAustrian
      ? voices.filter((v) => v.lang.toLowerCase().includes('de-at'))
      : [];
    const activeVoices = regionalPool.length > 0 ? regionalPool : voices;

    const femaleVoices = activeVoices.filter((v) =>
      FEMALE_VOICE_HINTS.some((hint) => v.name.toLowerCase().includes(hint))
    );
    const maleVoices = activeVoices.filter((v) =>
      MALE_VOICE_HINTS.some((hint) => v.name.toLowerCase().includes(hint))
    );

    const pickFrom = (pool: SpeechSynthesisVoice[], idx: number): SpeechSynthesisVoice | null => {
      if (pool.length > 0) return pool[idx % pool.length];
      if (activeVoices.length > 0) return activeVoices[idx % activeVoices.length];
      if (voices.length > 0) return voices[idx % voices.length];
      return null;
    };

    // Derive gentle turn-level expressiveness from stylePrompt so dialogue turns vary organically
    const styleLower = seg.stylePrompt.toLowerCase();
    let emotionPitchOffset = 0;
    let emotionRateMult = 1.0;
    if (/animated|enthusiastic|smiling|warm, animated/.test(styleLower)) {
      emotionPitchOffset = 0.03;
      emotionRateMult = 1.02;
    } else if (/concerned|skeptical|hesitation/.test(styleLower)) {
      emotionPitchOffset = -0.025;
      emotionRateMult = 0.96;
    } else if (/inquisitive|curious/.test(styleLower)) {
      emotionPitchOffset = 0.02;
    } else if (/reflective|thinking aloud/.test(styleLower)) {
      emotionRateMult = 0.97;
    }

    const chunkRateFactor = seg.rateFactor ?? 1.0;
    const clampRate = (r: number) => Math.max(0.72, Math.min(1.4, Number(r.toFixed(2))));

    if (seg.role === 'narrator') {
      return {
        voice: pickFrom(maleVoices.length ? maleVoices : activeVoices, 0),
        pitch: 0.94,
        rate: clampRate(baseRate * 0.96),
        volume: 0.92,
      };
    }

    if (seg.role === 'moderator') {
      return {
        voice: pickFrom(seg.gender === 'female' ? femaleVoices : maleVoices, 0),
        pitch: (seg.gender === 'female' ? 1.05 : 0.98) + emotionPitchOffset,
        rate: clampRate(baseRate * emotionRateMult * chunkRateFactor),
        volume: 0.96,
      };
    }

    if (seg.gender === 'female') {
      const idx = seg.role === 'guest_2' || seg.role === 'speaker_b' ? 1 : 0;
      return {
        voice: pickFrom(femaleVoices, idx),
        pitch: (idx === 0 ? 1.12 : 1.04) + emotionPitchOffset,
        rate: clampRate(baseRate * emotionRateMult * chunkRateFactor),
        volume: 0.92,
      };
    }

    const maleIdx = seg.role === 'guest_2' || seg.role === 'speaker_b' ? 1 : 0;
    return {
      voice: pickFrom(maleVoices, maleIdx),
      pitch: (maleIdx === 0 ? 0.91 : 0.85) + emotionPitchOffset,
      rate: clampRate(baseRate * emotionRateMult * chunkRateFactor),
      volume: 1.0,
    };
  }

  private speakBrowserSegment(
    seg: SpeechSegment,
    voices: SpeechSynthesisVoice[],
    token: number
  ): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synth || token !== this.runToken) {
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(seg.spokenText);
      utterance.lang = 'de-DE';
      const profile = this.selectVoiceAndProsody(voices, seg);
      if (profile.voice) {
        utterance.voice = profile.voice;
        utterance.lang = profile.voice.lang || 'de-DE';
      }
      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;
      utterance.volume = profile.volume;

      let completed = false;
      const done = () => {
        if (completed) return;
        completed = true;
        this.currentUtterance = null;
        resolve();
      };

      utterance.onend = done;
      utterance.onerror = done;

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    });
  }

  private async runBrowserSequence(
    trackId: string,
    sequence: AudioSequenceSegment[],
    speed: number,
    startIndex: number = 0
  ): Promise<void> {
    if (!this.synth) {
      this.setState({
        errorMessage: 'Sprachausgabe (SpeechSynthesis) wird von diesem Browser nicht unterstützt.',
      });
      return;
    }

    const clampedStart = Math.max(0, Math.min(sequence.length - 1, startIndex));
    this.stopAudio(true);
    const token = ++this.runToken;
    this.playbackSpeed = speed;
    this.activeSequence = sequence;
    this.activeSegmentIndex = clampedStart;

    this.setState({
      isPlaying: true,
      trackId,
      isGeneratingStudio: false,
      activeEngine: 'instant',
      masteringBadge: 'Broadcast Limiter',
      canSeek: sequence.length > 1,
      progressPct: Math.round((clampedStart / Math.max(1, sequence.length)) * 100),
      currentTimeSec: clampedStart,
      durationSec: sequence.length,
      errorMessage: null,
      currentStageLabel: 'Wird vorbereitet...',
      currentSpeakerLabel: null,
      ambienceScene: 'none',
    });

    const voices = await this.getLoadedGermanVoices();
    if (token !== this.runToken) return;

    const total = Math.max(1, sequence.length);
    for (let i = clampedStart; i < sequence.length; i++) {
      if (token !== this.runToken) return;
      this.activeSegmentIndex = i;
      const seg = sequence[i];
      const progressPct = Math.round(((i + 0.5) / total) * 100);

      if (seg.kind === 'chime') {
        const scene = seg.ambience ?? 'none';
        this.updateAmbience(scene, false);
        this.setState({
          isInPause: false,
          currentStageLabel: seg.label,
          currentSpeakerLabel: 'Signalton',
          ambienceScene: scene,
          progressPct,
          currentTimeSec: i + 1,
          durationSec: total,
        });
        await this.playWebAudioChime(seg.chime, token);
      } else if (seg.kind === 'pause') {
        const scene = seg.ambience ?? 'none';
        this.updateAmbience(scene, false);
        this.setState({
          ambienceScene: scene,
          progressPct,
          currentTimeSec: i + 1,
          durationSec: total,
        });
        await this.waitPauseWithCountdown(seg.durationMs, token, seg.label, seg.tick);
      } else {
        const scene = seg.ambience ?? 'none';
        this.updateAmbience(scene, true);
        this.setState({
          isInPause: false,
          currentStageLabel: seg.displayLabel,
          currentSpeakerLabel: seg.speakerName,
          ambienceScene: scene,
          progressPct,
          currentTimeSec: i + 1,
          durationSec: total,
        });
        await this.speakBrowserSegment(seg, voices, token);
      }
    }

    if (token === this.runToken) {
      this.stopAudio();
    }
  }

  private getWebAudioCurrentTimeSec(): number {
    if (!this.wavAudioBuffer) return 0;
    if (!this.audioCtx || this.state.isPaused || !this.wavBufferSource) {
      return Math.max(0, Math.min(this.wavDurationSec, this.wavOffsetSec));
    }
    const elapsed = Math.max(0, this.audioCtx.currentTime - this.wavStartCtxTime) * this.playbackSpeed;
    return Math.max(0, Math.min(this.wavDurationSec, this.wavOffsetSec + elapsed));
  }

  private getCurrentWavTimeSec(): number {
    if (this.currentAudioEl) {
      return this.currentAudioEl.currentTime || 0;
    }
    return this.getWebAudioCurrentTimeSec();
  }

  private getCurrentWavDurationSec(): number {
    if (this.currentAudioEl) {
      return this.currentAudioEl.duration || 0;
    }
    return this.wavDurationSec || 0;
  }

  private stopWebAudioBufferSource(): void {
    if (this.wavBufferSource) {
      this.wavBufferSource.onended = null;
      try {
        this.wavBufferSource.stop();
        this.wavBufferSource.disconnect();
      } catch {
        // ignore if already stopped
      }
      this.wavBufferSource = null;
    }
  }

  private startWebAudioBufferFrom(offsetSec: number, token: number): void {
    const ctx = this.getAudioContext();
    if (!ctx || !this.wavAudioBuffer || token !== this.runToken) return;

    this.stopWebAudioBufferSource();
    const safeOffset = Math.max(0, Math.min(Math.max(0, this.wavDurationSec - 0.05), offsetSec));
    const src = ctx.createBufferSource();
    src.buffer = this.wavAudioBuffer;
    src.playbackRate.setValueAtTime(this.playbackSpeed, ctx.currentTime);
    src.connect(this.getMasterBus(ctx));

    this.wavOffsetSec = safeOffset;
    this.wavStartCtxTime = ctx.currentTime;
    this.wavBufferSource = src;

    src.onended = () => {
      if (token !== this.runToken || this.wavBufferSource !== src || this.state.isPaused) {
        return;
      }
      if (this.state.loopStartSec !== null && this.state.loopEndSec !== null) {
        this.startWebAudioBufferFrom(this.state.loopStartSec, token);
        return;
      }
      const cur = this.getWebAudioCurrentTimeSec();
      if (cur >= Math.max(0, this.wavDurationSec - 0.35)) {
        this.stopAudio();
      }
    };

    src.start(0, safeOffset);
  }

  public pauseAudio(): void {
    if (!this.state.isPlaying || this.state.isPaused) return;
    if (this.state.activeEngine === 'studio' && this.currentAudioEl) {
      this.currentAudioEl.pause();
      this.setState({ isPaused: true });
      return;
    }
    if (this.state.activeEngine === 'studio' && this.wavAudioBuffer) {
      this.wavOffsetSec = this.getWebAudioCurrentTimeSec();
      this.setState({ isPaused: true });
      this.stopWebAudioBufferSource();
      return;
    }
    if (this.activePauseIntervalId || this.state.isInPause) {
      this.updateAmbience('none', false);
      this.setState({ isPaused: true });
      return;
    }
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
      this.updateAmbience('none', false);
      this.setState({ isPaused: true });
    }
  }

  public resumeAudio(): void {
    if (!this.state.isPlaying || !this.state.isPaused) return;
    if (this.state.activeEngine === 'studio' && this.currentAudioEl) {
      this.currentAudioEl.play().catch(() => {});
      this.setState({ isPaused: false });
      return;
    }
    if (this.state.activeEngine === 'studio' && this.wavAudioBuffer) {
      const token = this.runToken;
      this.setState({ isPaused: false });
      this.startWebAudioBufferFrom(this.wavOffsetSec, token);
      return;
    }
    if (this.activePauseIntervalId || this.state.isInPause) {
      this.updateAmbience(this.state.ambienceScene, false);
      this.setState({ isPaused: false });
      return;
    }
    if (this.synth && this.synth.paused) {
      this.synth.resume();
      this.updateAmbience(this.state.ambienceScene, true);
      this.setState({ isPaused: false });
    }
  }

  public togglePause(): void {
    if (!this.state.isPlaying) return;
    if (this.state.isPaused) {
      this.resumeAudio();
    } else {
      this.pauseAudio();
    }
  }

  public setLoopPointA(): void {
    if (
      !this.state.isPlaying ||
      this.state.activeEngine !== 'studio' ||
      (!this.currentAudioEl && !this.wavAudioBuffer)
    ) {
      return;
    }
    const t = Math.max(0, Number(this.getCurrentWavTimeSec().toFixed(1)));
    const keepEnd =
      this.state.loopEndSec !== null && this.state.loopEndSec > t + 0.5
        ? this.state.loopEndSec
        : null;
    this.setState({ loopStartSec: t, loopEndSec: keepEnd });
  }

  public setLoopPointB(): void {
    if (
      !this.state.isPlaying ||
      this.state.activeEngine !== 'studio' ||
      (!this.currentAudioEl && !this.wavAudioBuffer)
    ) {
      return;
    }
    const duration = this.getCurrentWavDurationSec();
    const rawB = Math.min(
      duration > 0 ? duration : 9999,
      Number(this.getCurrentWavTimeSec().toFixed(1))
    );
    const startA =
      this.state.loopStartSec !== null
        ? this.state.loopStartSec
        : Math.max(0, Number((rawB - 4).toFixed(1)));
    const safeB = Math.max(startA + 0.6, rawB);
    this.setState({ loopStartSec: startA, loopEndSec: Number(safeB.toFixed(1)) });
    if (this.currentAudioEl) {
      this.currentAudioEl.currentTime = startA;
    } else if (this.wavAudioBuffer) {
      this.wavOffsetSec = startA;
      if (!this.state.isPaused) {
        this.startWebAudioBufferFrom(startA, this.runToken);
      }
    }
  }

  public clearLoop(): void {
    if (this.state.loopStartSec !== null || this.state.loopEndSec !== null) {
      this.setState({ loopStartSec: null, loopEndSec: null });
    }
  }

  /**
   * Forward or Rewind audio playback for testing & review in BOTH Studio .WAV and Instant modes.
   */
  public seekBy(deltaSeconds: number): void {
    if (!this.state.isPlaying) return;

    if (this.state.activeEngine === 'studio' && (this.currentAudioEl || this.wavAudioBuffer)) {
      const duration = this.getCurrentWavDurationSec();
      if (duration > 0) {
        const nextTime = Math.max(
          0,
          Math.min(duration - 0.25, this.getCurrentWavTimeSec() + deltaSeconds)
        );
        if (this.currentAudioEl) {
          this.currentAudioEl.currentTime = nextTime;
        } else if (this.wavAudioBuffer) {
          this.wavOffsetSec = nextTime;
          if (!this.state.isPaused) {
            this.startWebAudioBufferFrom(nextTime, this.runToken);
          }
        }
        this.setState({
          currentTimeSec: Math.round(nextTime),
          durationSec: Math.round(duration),
          progressPct: Math.min(100, Math.round((nextTime / duration) * 100)),
        });
      }
      return;
    }

    if (this.activeSequence && this.state.trackId) {
      const seq = this.activeSequence;
      const stepCount =
        deltaSeconds >= 0
          ? Math.max(1, Math.round(deltaSeconds / 5))
          : -Math.max(1, Math.round(Math.abs(deltaSeconds) / 5));
      let targetIdx = Math.max(0, Math.min(seq.length - 1, this.activeSegmentIndex + stepCount));
      // Prefer landing on a non-pause segment for clean testing feedback
      while (deltaSeconds >= 0 && targetIdx < seq.length - 1 && seq[targetIdx].kind === 'pause') {
        targetIdx++;
      }
      while (deltaSeconds < 0 && targetIdx > 0 && seq[targetIdx].kind === 'pause') {
        targetIdx--;
      }
      void this.runBrowserSequence(this.state.trackId, seq, this.playbackSpeed, targetIdx);
    }
  }

  public seekToFraction(fraction: number): void {
    if (!this.state.isPlaying) return;
    const clamped = Math.max(0, Math.min(1, fraction));

    if (this.state.activeEngine === 'studio' && (this.currentAudioEl || this.wavAudioBuffer)) {
      const duration = this.getCurrentWavDurationSec();
      if (duration > 0) {
        const nextTime = Math.min(duration - 0.25, clamped * duration);
        if (this.currentAudioEl) {
          this.currentAudioEl.currentTime = nextTime;
        } else if (this.wavAudioBuffer) {
          this.wavOffsetSec = nextTime;
          if (!this.state.isPaused) {
            this.startWebAudioBufferFrom(nextTime, this.runToken);
          }
        }
        this.setState({
          currentTimeSec: Math.round(nextTime),
          durationSec: Math.round(duration),
          progressPct: Math.round(clamped * 100),
        });
      }
      return;
    }

    if (this.activeSequence && this.state.trackId) {
      const seq = this.activeSequence;
      const targetIdx = Math.min(seq.length - 1, Math.floor(clamped * seq.length));
      void this.runBrowserSequence(this.state.trackId, seq, this.playbackSpeed, targetIdx);
    }
  }

  /**
   * Plays Sprechen dialogues, speaking topics, or single vocabulary terms.
   * Uses Studio Neural Audio (.WAV) when mode is 'studio' (with seamless browser fallback on error/rate limit).
   */
  public async playAudio(
    trackId: string,
    text: string,
    speed: number = this.playbackSpeed,
    mode: AudioEngineMode = 'instant'
  ): Promise<void> {
    // Synchronously unlock Web Audio within user gesture before async fetch
    this.getAudioContext();

    if ((this.state.isPlaying || this.state.isGeneratingStudio) && this.state.trackId === trackId) {
      this.stopAudio();
      return;
    }

    const isShortVocab = text.trim().length < 55 && !text.includes(':');
    if (mode !== 'studio' || isShortVocab) {
      const sequence = buildDialogueOrTextSequence(text, trackId);
      await this.runBrowserSequence(trackId, sequence, speed);
      return;
    }

    this.stopAudio();
    const token = ++this.runToken;
    this.playbackSpeed = speed;

    this.setState({
      isPlaying: false,
      trackId,
      isGeneratingStudio: true,
      activeEngine: 'studio',
      ambienceScene: 'none',
      masteringBadge: 'LUFS Mastering...',
      canSeek: true,
      currentStageLabel: 'Studio-Sprachbeispiel (.WAV) wird generiert...',
      currentSpeakerLabel: 'KI-Sprecher',
      progressPct: 15,
      currentTimeSec: 0,
      durationSec: 0,
      errorMessage: null,
    });

    try {
      const cacheKey = `speech|${trackId}|${text.trim()}`;
      let entry = this.wavBlobCache.get(cacheKey);
      if (!entry) {
        const res = await fetch('/api/tts/speech', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ trackId, text }),
        });
        if (!res.ok) {
          throw new Error(`Studio Speech HTTP ${res.status}`);
        }
        const masteredLufs = res.headers.get('X-Mastered-LUFS');
        const blob = this.normalizeWavBlob(await res.blob());
        entry = { blob, masteredLufs };
        this.wavBlobCache.set(cacheKey, entry);
      }

      if (token !== this.runToken) return;
      await this.playWavBlobElement(
        entry.blob,
        trackId,
        speed,
        token,
        'none',
        'Studio-Sprachbeispiel (.WAV)',
        'Natürliche A1 KI-Stimmen',
        `${entry.masteredLufs ?? '-16.5'} LUFS · -1 dBTP`
      );
    } catch {
      if (token !== this.runToken) return;
      const sequence = buildDialogueOrTextSequence(text, trackId);
      await this.runBrowserSequence(trackId, sequence, speed);
    }
  }

  private normalizeWavBlob(blob: Blob): Blob {
    if (blob.type && blob.type.startsWith('audio/')) {
      return blob;
    }
    return new Blob([blob], { type: 'audio/wav' });
  }

  private async playWavViaWebAudio(
    wavBlob: Blob,
    trackId: string,
    speed: number,
    token: number,
    ambienceScene: AmbienceScene,
    stageLabel: string,
    speakerLabel: string,
    masteringBadge: string,
    isCachedHit: boolean
  ): Promise<void> {
    const ctx = this.getAudioContext();
    if (!ctx) {
      throw new Error('Web Audio API wird von diesem Browser nicht unterstützt.');
    }
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const arrBuf = await wavBlob.arrayBuffer();
    if (token !== this.runToken) return;
    const decoded = await ctx.decodeAudioData(arrBuf);
    if (token !== this.runToken) return;

    this.wavAudioBuffer = decoded;
    this.wavDurationSec = decoded.duration;
    this.wavOffsetSec = 0;
    this.playbackSpeed = speed;

    if (this.wavProgressTimerId) {
      clearInterval(this.wavProgressTimerId);
      this.wavProgressTimerId = null;
    }

    this.setState({
      isPlaying: true,
      isPaused: false,
      isGeneratingStudio: false,
      trackId,
      activeEngine: 'studio',
      ambienceScene,
      masteringBadge,
      isCachedHit,
      loopStartSec: null,
      loopEndSec: null,
      canSeek: true,
      currentStageLabel: stageLabel,
      currentSpeakerLabel: speakerLabel,
      progressPct: 0,
      currentTimeSec: 0,
      durationSec: Math.round(decoded.duration),
      errorMessage: null,
    });

    this.startWebAudioBufferFrom(0, token);

    this.wavProgressTimerId = setInterval(() => {
      if (token !== this.runToken || !this.wavAudioBuffer) return;
      const cur = this.getWebAudioCurrentTimeSec();
      const { loopStartSec, loopEndSec, isPaused } = this.state;
      if (!isPaused && loopStartSec !== null && loopEndSec !== null && cur >= loopEndSec) {
        this.startWebAudioBufferFrom(loopStartSec, token);
        return;
      }
      const dur = Math.max(0.1, this.wavDurationSec);
      const pct = Math.min(100, Math.round((cur / dur) * 100));
      this.setState({
        progressPct: pct,
        currentTimeSec: Math.round(cur),
        durationSec: Math.round(this.wavDurationSec),
      });
    }, 100);
  }

  private async playWavBlobElement(
    wavBlob: Blob,
    trackId: string,
    speed: number,
    token: number,
    ambienceScene: AmbienceScene,
    stageLabel: string,
    speakerLabel: string,
    masteringBadge: string,
    isCachedHit: boolean = false
  ): Promise<void> {
    const normalizedBlob = this.normalizeWavBlob(wavBlob);
    const objUrl = URL.createObjectURL(normalizedBlob);
    this.currentAudioObjectUrl = objUrl;
    const audioEl = new Audio(objUrl);
    audioEl.preload = 'auto';
    audioEl.playbackRate = speed;
    (audioEl as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    this.currentAudioEl = audioEl;

    if (this.loopMonitorId) {
      clearInterval(this.loopMonitorId);
      this.loopMonitorId = null;
    }

    const enforceLoopBounds = () => {
      if (token !== this.runToken || !this.currentAudioEl) return;
      const { loopStartSec, loopEndSec } = this.state;
      if (
        loopStartSec !== null &&
        loopEndSec !== null &&
        this.currentAudioEl.currentTime >= loopEndSec
      ) {
        this.currentAudioEl.currentTime = loopStartSec;
      }
    };

    this.loopMonitorId = setInterval(enforceLoopBounds, 80);

    audioEl.onloadedmetadata = () => {
      if (token !== this.runToken || !audioEl.duration || !Number.isFinite(audioEl.duration)) {
        return;
      }
      this.setState({
        durationSec: Math.round(audioEl.duration),
      });
    };

    audioEl.ontimeupdate = () => {
      if (token !== this.runToken || !audioEl.duration || !Number.isFinite(audioEl.duration)) {
        return;
      }
      enforceLoopBounds();
      const pct = Math.min(100, Math.round((audioEl.currentTime / audioEl.duration) * 100));
      this.setState({
        progressPct: pct,
        currentTimeSec: Math.round(audioEl.currentTime),
        durationSec: Math.round(audioEl.duration),
      });
    };

    audioEl.onended = () => {
      if (token !== this.runToken) return;
      if (this.state.loopStartSec !== null && this.state.loopEndSec !== null) {
        audioEl.currentTime = this.state.loopStartSec;
        audioEl.play().catch(() => {});
        return;
      }
      this.stopAudio();
    };

    audioEl.onerror = () => {
      if (token !== this.runToken) return;
      this.stopAudio();
      this.setState({
        errorMessage: 'Studio-WAV konnte im Browser nicht abgespielt werden.',
      });
    };

    this.setState({
      isPlaying: true,
      isPaused: false,
      isGeneratingStudio: false,
      trackId,
      activeEngine: 'studio',
      ambienceScene,
      masteringBadge,
      isCachedHit,
      loopStartSec: null,
      loopEndSec: null,
      canSeek: true,
      currentStageLabel: stageLabel,
      currentSpeakerLabel: speakerLabel,
      progressPct: 0,
    });

    try {
      await audioEl.play();
    } catch {
      if (token !== this.runToken) return;
      // Browser autoplay gesture window may have expired after async API fetch,
      // or HTMLAudioElement rejected the blob — fall back to unlocked AudioContext playback.
      if (this.loopMonitorId) {
        clearInterval(this.loopMonitorId);
        this.loopMonitorId = null;
      }
      audioEl.pause();
      audioEl.onloadedmetadata = null;
      audioEl.ontimeupdate = null;
      audioEl.onended = null;
      audioEl.onerror = null;
      audioEl.src = '';
      this.currentAudioEl = null;
      if (this.currentAudioObjectUrl) {
        URL.revokeObjectURL(this.currentAudioObjectUrl);
        this.currentAudioObjectUrl = null;
      }

      await this.playWavViaWebAudio(
        normalizedBlob,
        trackId,
        speed,
        token,
        ambienceScene,
        stageLabel,
        speakerLabel,
        masteringBadge,
        isCachedHit
      );
    }
  }

  public stopAudio(preserveSequence: boolean = false): void {
    this.runToken++;

    if (this.activeTimeoutId) {
      clearTimeout(this.activeTimeoutId);
      this.activeTimeoutId = null;
    }

    if (this.activePauseIntervalId) {
      clearInterval(this.activePauseIntervalId);
      this.activePauseIntervalId = null;
    }
    this.activePauseResolver = null;

    if (this.loopMonitorId) {
      clearInterval(this.loopMonitorId);
      this.loopMonitorId = null;
    }

    if (this.wavProgressTimerId) {
      clearInterval(this.wavProgressTimerId);
      this.wavProgressTimerId = null;
    }

    this.stopWebAudioBufferSource();
    this.wavAudioBuffer = null;
    this.wavOffsetSec = 0;
    this.wavDurationSec = 0;

    if (this.synth) {
      this.synth.cancel();
    }
    this.currentUtterance = null;

    if (!preserveSequence) {
      this.activeSequence = null;
      this.activeSegmentIndex = 0;
      this.stopAmbienceImmediately();
    }

    if (this.currentAudioEl) {
      this.currentAudioEl.pause();
      this.currentAudioEl.onloadedmetadata = null;
      this.currentAudioEl.ontimeupdate = null;
      this.currentAudioEl.onended = null;
      this.currentAudioEl.onerror = null;
      this.currentAudioEl.src = '';
      this.currentAudioEl = null;
    }

    if (this.currentAudioObjectUrl) {
      URL.revokeObjectURL(this.currentAudioObjectUrl);
      this.currentAudioObjectUrl = null;
    }

    if (!preserveSequence) {
      this.setState({
        isPlaying: false,
        isPaused: false,
        isInPause: false,
        trackId: null,
        isGeneratingStudio: false,
        currentStageLabel: null,
        currentSpeakerLabel: null,
        ambienceScene: 'none',
        masteringBadge: null,
        loopStartSec: null,
        loopEndSec: null,
        isCachedHit: false,
        canSeek: false,
        progressPct: 0,
        currentTimeSec: 0,
        durationSec: 0,
      });
    }
  }

  public downloadAudioTrack(audioFileName: string, transcriptText: string): DownloadResult {
    const baseName = audioFileName.replace(/\.(mp3|wav|txt)$/i, '');
    const cleanFileName = `${baseName}-Transkript.txt`;
    const fullContent = `=====================================================
A1 GERMAN EXAMS - SPRECHEN MUSTERDIALOG
Datei: ${audioFileName}
=====================================================

${transcriptText}

-----------------------------------------------------
Offizielles Goethe / ÖSD Zertifikat A1 Übungsmaterial
`;

    const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = cleanFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    return {
      success: true,
      fileName: cleanFileName,
      blobUrl,
      savedPathDescription: `Downloads/${cleanFileName}`,
      mimeType: 'text/plain',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }
}

export const audioPlayer = new WebAudioPlayer();
