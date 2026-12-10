import { ExamPictureCard } from '../types/exam';

/**
 * Splits a multi-picture sample speech string (e.g. Aufgabe 2 "Bild 1 ... Bild 2 ... Bild 3 ...")
 * so each image in `images` receives its corresponding answer block.
 */
export function splitAnswerBlocksByPictures(
  text: string | undefined,
  images: ExamPictureCard[]
): string[] {
  if (!text || images.length === 0) return [];

  const byHeading = text
    .trim()
    .split(/\n+(?=(?:Bild|Picture)\s+\d+)/i)
    .map((s) => s.trim())
    .filter(Boolean);

  if (byHeading.length >= images.length) {
    return images.map((pic, idx) => {
      const picNum = pic.number || idx + 1;
      const matched = byHeading.find((blk) =>
        new RegExp(`^(?:Bild|Picture)\\s+${picNum}\\b`, 'i').test(blk)
      );
      return matched || byHeading[idx] || '';
    });
  }

  const byBlankLine = text
    .trim()
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  return images.map((_, idx) => byBlankLine[idx] || '');
}

/**
 * Replaces a single picture's answer block inside the combined `sampleDialogueOrSpeech` string.
 */
export function updateAnswerBlockForPicture(
  fullText: string,
  images: ExamPictureCard[],
  picIndex: number,
  nextBlockText: string
): string {
  const blocks = splitAnswerBlocksByPictures(fullText, images);
  const padded = images.map((_, idx) => blocks[idx] || '');
  padded[picIndex] = nextBlockText;
  return padded.filter(Boolean).join('\n\n');
}

export interface PairedTopicItem {
  topicDe: string;
  answerDe: string;
  topicEn?: string;
  answerEn?: string;
}

/**
 * Pairs Aufgabe 1 topic blocks ("• Topic?:\nAnswer...") with their corresponding English block.
 */
export function pairTopicAnswers(
  deText: string,
  enText?: string
): PairedTopicItem[] {
  const deBlocks = deText
    .trim()
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
  const enBlocks = (enText || '')
    .trim()
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return deBlocks.map((blk, idx) => {
    const deLines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
    const topicDe = deLines[0] || '';
    const answerDe = deLines.slice(1).join(' ');

    const enBlk = enBlocks[idx] || '';
    const enLines = enBlk.split('\n').map((l) => l.trim()).filter(Boolean);
    const topicEn = enLines[0] || '';
    const answerEn = enLines.slice(1).join(' ');

    return {
      topicDe,
      answerDe: answerDe || topicDe,
      topicEn: topicEn || undefined,
      answerEn: answerEn || (enLines.length === 1 ? topicEn : undefined),
    };
  });
}

export interface PairedPictureAnswerItem {
  questionDe: string;
  answerDe: string;
  rawDe: string;
  questionEn?: string;
  answerEn?: string;
  rawEn?: string;
}

export interface PairedPictureBlock {
  headingDe: string;
  headingEn?: string;
  items: PairedPictureAnswerItem[];
}

/**
 * Pairs Aufgabe 2 lines for a single picture ("Bild X..." + 1..4) with its English lines.
 */
export function pairPictureQuestionAnswers(
  deBlock: string,
  enBlock?: string
): PairedPictureBlock {
  const deLines = deBlock.split('\n').map((l) => l.trim()).filter(Boolean);
  const enLines = (enBlock || '').split('\n').map((l) => l.trim()).filter(Boolean);

  const hasHeadingDe = deLines[0] ? /^(Bild|Picture)\s+\d+/i.test(deLines[0]) : false;
  const hasHeadingEn = enLines[0] ? /^(Bild|Picture)\s+\d+/i.test(enLines[0]) : false;

  const headingDe = hasHeadingDe ? deLines[0] : '';
  const headingEn = hasHeadingEn ? enLines[0] : undefined;

  const deItems = hasHeadingDe ? deLines.slice(1) : deLines;
  const enItems = hasHeadingEn ? enLines.slice(1) : enLines;

  const items: PairedPictureAnswerItem[] = deItems.map((line, idx) => {
    const mDe = line.match(/^([1-4]\.\s+[^?]+\?)\s*(.*)$/);
    const enLine = enItems[idx] || '';
    const mEn = enLine.match(/^([1-4]\.\s+[^?]+\?)\s*(.*)$/);

    return {
      questionDe: mDe ? mDe[1] : '',
      answerDe: mDe ? mDe[2] : line,
      rawDe: line,
      questionEn: mEn ? mEn[1] : undefined,
      answerEn: mEn ? mEn[2] : enLine || undefined,
      rawEn: enLine || undefined,
    };
  });

  return { headingDe, headingEn, items };
}

export interface PairedDialogueLine {
  deLine: string;
  enLine?: string;
}

/**
 * Pairs Aufgabe 3 dialogue turns line-by-line so English appears directly beneath each German turn.
 */
export function pairDialogueLines(
  deText: string,
  enText?: string
): PairedDialogueLine[] {
  const deLines = deText.split('\n').map((l) => l.trim()).filter(Boolean);
  const enLines = (enText || '').split('\n').map((l) => l.trim()).filter(Boolean);

  return deLines.map((deLine, idx) => ({
    deLine,
    enLine: enLines[idx] || undefined,
  }));
}

