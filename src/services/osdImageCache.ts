import { ExamSet } from '../types/exam';
import {
  BUILTIN_SET_2_PHOTOS,
  BUILTIN_SET_3_PHOTOS,
  BUILTIN_SET_4_PHOTOS,
  BUILTIN_SET_5_PHOTOS,
  BUILTIN_SET_6_PHOTOS,
  BUILTIN_SET_7_PHOTOS,
  BUILTIN_SET_8_PHOTOS,
  BUILTIN_SET_9_PHOTOS,
  BUILTIN_SET_10_PHOTOS,
  BUILTIN_SET_11_PHOTOS,
  BUILTIN_SET_12_PHOTOS,
  BUILTIN_SET_13_PHOTOS,
  BUILTIN_SET_14_PHOTOS,
  BUILTIN_SET_15_PHOTOS,
  BUILTIN_SET_16_PHOTOS,
  BUILTIN_SET_17_PHOTOS,
  BUILTIN_SET_18_PHOTOS,
  BUILTIN_SET_19_PHOTOS,
  BUILTIN_SET_20_PHOTOS,
  SCENE_PHOTO_LIBRARY,
} from './osdVisualEngine';

export interface CachedOsdImage {
  dataUrl: string;
  format: 'JPEG' | 'PNG';
  width: number;
  height: number;
}

export const OSD_ASSET_PATHS = {
  sprechenIcon: '/assets/osd/sprechen_icon.png',
  aufgabe1Bubbles: '/assets/osd/aufgabe1_bubbles.jpg',
  aufgabe1Template: '/assets/osd/aufgabe1_template.png',
  aufgabe2Bild1: '/assets/osd/aufgabe2_bild1.jpg',
  aufgabe2Bild2: '/assets/osd/aufgabe2_bild2.jpg',
  aufgabe2Bild3: '/assets/osd/aufgabe2_bild3.jpg',
  aufgabe3Rollenspiel: '/assets/osd/aufgabe3_rollenspiel.jpg',
  a2Aufgabe1Bubbles: '/assets/aistudio/1796829499331_22827746.jpg',
  a2AusflugBoard: '/assets/aistudio/Screenshot_20261209-133058_de8b15a8.jpg',
  a2FamilienfestBoard: '/assets/aistudio/Screenshot_20261208-210517_dd540f40.jpg',
  set2Bubbles: BUILTIN_SET_2_PHOTOS.bubbles,
  set2Bild1: BUILTIN_SET_2_PHOTOS.bild1,
  set2Bild2: BUILTIN_SET_2_PHOTOS.bild2,
  set2Bild3: BUILTIN_SET_2_PHOTOS.bild3,
  set3Bubbles: BUILTIN_SET_3_PHOTOS.bubbles,
  set3Bild1: BUILTIN_SET_3_PHOTOS.bild1,
  set3Bild2: BUILTIN_SET_3_PHOTOS.bild2,
  set3Bild3: BUILTIN_SET_3_PHOTOS.bild3,
  set4Bubbles: BUILTIN_SET_4_PHOTOS.bubbles,
  set5Bubbles: BUILTIN_SET_5_PHOTOS.bubbles,
  set6Bubbles: BUILTIN_SET_6_PHOTOS.bubbles,
  set7Bubbles: BUILTIN_SET_7_PHOTOS.bubbles,
  set8Bubbles: BUILTIN_SET_8_PHOTOS.bubbles,
  set9Bubbles: BUILTIN_SET_9_PHOTOS.bubbles,
  set10Bubbles: BUILTIN_SET_10_PHOTOS.bubbles,
  set11Bubbles: BUILTIN_SET_11_PHOTOS.bubbles,
  set12Bubbles: BUILTIN_SET_12_PHOTOS.bubbles,
  set13Bubbles: BUILTIN_SET_13_PHOTOS.bubbles,
  set14Bubbles: BUILTIN_SET_14_PHOTOS.bubbles,
  set15Bubbles: BUILTIN_SET_15_PHOTOS.bubbles,
  set16Bubbles: BUILTIN_SET_16_PHOTOS.bubbles,
  set17Bubbles: BUILTIN_SET_17_PHOTOS.bubbles,
  set18Bubbles: BUILTIN_SET_18_PHOTOS.bubbles,
  set19Bubbles: BUILTIN_SET_19_PHOTOS.bubbles,
  set20Bubbles: BUILTIN_SET_20_PHOTOS.bubbles,
} as const;

const imageCache = new Map<string, CachedOsdImage>();
let preloadPromise: Promise<void> | null = null;
const MAX_RASTER_DIM = 900;

function loadImageAsDataUrl(url: string): Promise<CachedOsdImage | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    let settled = false;
    const done = (val: CachedOsdImage | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };
    const timer = setTimeout(() => done(null), 6000);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const natW = img.naturalWidth || img.width || 800;
        const natH = img.naturalHeight || img.height || 600;
        const scale = Math.min(1, MAX_RASTER_DIM / Math.max(natW, natH));
        const w = Math.max(1, Math.round(natW * scale));
        const h = Math.max(1, Math.round(natH * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          done(null);
          return;
        }
        const lower = url.toLowerCase();
        const isSvg = lower.endsWith('.svg') || lower.startsWith('data:image/svg');
        const isTruePng = !isSvg && (lower.endsWith('.png') || lower.startsWith('data:image/png'));
        if (!isTruePng) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);
        const mime = isTruePng ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mime, isTruePng ? undefined : 0.84);
        done({
          dataUrl,
          format: isTruePng ? 'PNG' : 'JPEG',
          width: w,
          height: h,
        });
      } catch {
        done(null);
      }
    };
    img.onerror = () => done(null);
    img.src = url;
  });
}

async function runInBatches<T>(
  items: T[],
  batchSize: number,
  worker: (item: T) => Promise<void>
): Promise<void> {
  for (let i = 0; i < items.length; i += batchSize) {
    const slice = items.slice(i, i + batchSize);
    await Promise.all(slice.map(worker));
  }
}

function parseDataUrlDimensionsSync(dataUrl: string): CachedOsdImage | undefined {
  if (!dataUrl.startsWith('data:image/')) return undefined;
  const isPng = dataUrl.startsWith('data:image/png');
  const isJpeg =
    dataUrl.startsWith('data:image/jpeg') || dataUrl.startsWith('data:image/jpg');
  if (!isPng && !isJpeg) return undefined;

  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return undefined;
    const b64 = dataUrl.slice(commaIdx + 1, commaIdx + 4096);
    const bin = atob(b64);
    if (isPng && bin.length >= 24) {
      const width =
        ((bin.charCodeAt(16) << 24) |
          (bin.charCodeAt(17) << 16) |
          (bin.charCodeAt(18) << 8) |
          bin.charCodeAt(19)) >>>
        0;
      const height =
        ((bin.charCodeAt(20) << 24) |
          (bin.charCodeAt(21) << 16) |
          (bin.charCodeAt(22) << 8) |
          bin.charCodeAt(23)) >>>
        0;
      if (width > 0 && height > 0) {
        return { dataUrl, format: 'PNG', width, height };
      }
    }
    if (isJpeg && bin.length >= 10) {
      let i = 2;
      while (i + 8 < bin.length) {
        if (bin.charCodeAt(i) !== 0xff) {
          i++;
          continue;
        }
        const marker = bin.charCodeAt(i + 1);
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          const height = (bin.charCodeAt(i + 5) << 8) | bin.charCodeAt(i + 6);
          const width = (bin.charCodeAt(i + 7) << 8) | bin.charCodeAt(i + 8);
          if (width > 0 && height > 0) {
            return { dataUrl, format: 'JPEG', width, height };
          }
          break;
        }
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01) {
          i += 2;
          continue;
        }
        const len = (bin.charCodeAt(i + 2) << 8) | bin.charCodeAt(i + 3);
        if (len < 2) break;
        i += 2 + len;
      }
    }
    // Safe 4:3 default fallback if SOF header sits deeper in metadata
    return {
      dataUrl,
      format: isPng ? 'PNG' : 'JPEG',
      width: 800,
      height: 600,
    };
  } catch {
    return undefined;
  }
}

export function preloadOsdImages(): Promise<void> {
  if (preloadPromise) return preloadPromise;
  const allBuiltinUrls = [
    BUILTIN_SET_2_PHOTOS,
    BUILTIN_SET_3_PHOTOS,
    BUILTIN_SET_4_PHOTOS,
    BUILTIN_SET_5_PHOTOS,
    BUILTIN_SET_6_PHOTOS,
    BUILTIN_SET_7_PHOTOS,
    BUILTIN_SET_8_PHOTOS,
    BUILTIN_SET_9_PHOTOS,
    BUILTIN_SET_10_PHOTOS,
    BUILTIN_SET_11_PHOTOS,
    BUILTIN_SET_12_PHOTOS,
    BUILTIN_SET_13_PHOTOS,
    BUILTIN_SET_14_PHOTOS,
    BUILTIN_SET_15_PHOTOS,
    BUILTIN_SET_16_PHOTOS,
    BUILTIN_SET_17_PHOTOS,
    BUILTIN_SET_18_PHOTOS,
    BUILTIN_SET_19_PHOTOS,
    BUILTIN_SET_20_PHOTOS,
  ].flatMap((p) => Object.values(p));

  const urlSet = new Set<string>([
    ...Object.values(OSD_ASSET_PATHS),
    ...allBuiltinUrls,
    ...SCENE_PHOTO_LIBRARY.map((s) => s.imageUrl),
  ]);
  const urls = Array.from(urlSet).filter((u) => Boolean(u) && !imageCache.has(u));
  preloadPromise = runInBatches(urls, 10, async (url) => {
    if (imageCache.has(url)) return;
    const loaded = await loadImageAsDataUrl(url);
    if (loaded) {
      imageCache.set(url, loaded);
    }
  });
  return preloadPromise;
}

export async function preloadSingleOsdImage(url: string): Promise<CachedOsdImage | null> {
  if (!url) return null;
  const existing = imageCache.get(url);
  if (existing) return existing;
  const loaded = await loadImageAsDataUrl(url);
  if (loaded) {
    imageCache.set(url, loaded);
    return loaded;
  }
  if (url.startsWith('data:image/')) {
    const parsed = parseDataUrlDimensionsSync(url);
    if (parsed) {
      imageCache.set(url, parsed);
      return parsed;
    }
  }
  return null;
}

export async function preloadExamSetImages(exam: ExamSet): Promise<void> {
  const urls: string[] = [];
  exam.sprechenTeile.forEach((teil) => {
    teil.images?.forEach((im) => {
      if (im.imageUrl && !imageCache.has(im.imageUrl)) {
        urls.push(im.imageUrl);
      }
    });
  });
  if (urls.length === 0) return;
  await runInBatches(urls, 8, async (u) => {
    await preloadSingleOsdImage(u);
  });
}

export async function ensureExamImagesReady(examSets: ExamSet[]): Promise<void> {
  const needed = new Set<string>([
    OSD_ASSET_PATHS.sprechenIcon,
    OSD_ASSET_PATHS.aufgabe1Template,
  ]);
  examSets.forEach((exam) => {
    exam.sprechenTeile.forEach((teil) => {
      teil.images?.forEach((im) => {
        if (im.imageUrl) needed.add(im.imageUrl);
      });
    });
  });
  const missing = Array.from(needed).filter((u) => u && !imageCache.has(u));
  if (missing.length > 0) {
    await runInBatches(missing, 10, async (u) => {
      await preloadSingleOsdImage(u);
    });
  }
}

export function getCachedOsdImage(url: string): CachedOsdImage | undefined {
  const cached = imageCache.get(url);
  if (cached) return cached;
  if (url.startsWith('data:image/')) {
    const parsed = parseDataUrlDimensionsSync(url);
    if (parsed) {
      imageCache.set(url, parsed);
      return parsed;
    }
  }
  return undefined;
}

export function getExportImageSrc(url: string): string {
  const cached = imageCache.get(url);
  if (cached) return cached.dataUrl;
  if (url.startsWith('data:image/')) return url;
  if (typeof window !== 'undefined' && window.location?.origin && url.startsWith('/')) {
    return `${window.location.origin}${url}`;
  }
  return url;
}
