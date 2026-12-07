export type AcousticProfile = 'clean' | 'pa' | 'phone' | 'radio';
export type AmbienceScene = 'none' | 'pa' | 'phone' | 'hall' | 'cafe' | 'radio';
export type ChimeType =
  | 'pa_ding_dong'
  | 'voicemail_beep'
  | 'voicemail_beep_short'
  | 'radio_jingle'
  | 'radio_jingle_outro'
  | 'exam_chime';
export type GeminiVoiceName = 'Fenrir' | 'Charon' | 'Kore' | 'Puck' | 'Zephyr';
export type SpeakerRole =
  | 'narrator'
  | 'speaker_a'
  | 'speaker_b'
  | 'moderator'
  | 'guest_1'
  | 'guest_2';

export interface ChimeSegment {
  kind: 'chime';
  chime: ChimeType;
  label: string;
  ambience?: AmbienceScene;
}

export interface PauseSegment {
  kind: 'pause';
  durationMs: number;
  label?: string;
  ambience?: AmbienceScene;
  tick?: boolean;
}

export interface SpeechSegment {
  kind: 'speech';
  text: string;
  spokenText: string;
  speakerName: string;
  role: SpeakerRole;
  gender: 'male' | 'female';
  stylePrompt: string;
  acoustic: AcousticProfile;
  ambience: AmbienceScene;
  displayLabel: string;
  voiceName: GeminiVoiceName;
  rateFactor?: number;
  cacheKey?: string;
}

export type AudioSequenceSegment = ChimeSegment | PauseSegment | SpeechSegment;

const FEMALE_MARKERS = [
  'frau',
  'miriam',
  'lisa',
  'katrin',
  'hannah',
  'svenja',
  'claudia',
  'anna',
  'julia',
  'sabine',
  'elena',
  'sophie',
  'petra',
  'maria',
  'lena',
  'nina',
  'laura',
  'sarah',
  'katharina',
  'christine',
  'monika',
  'ulrike',
  'sandra',
  'susanne',
  'anke',
  'leonie',
  'jana',
  'marion',
  'ines',
  'tanja',
  'clara',
  'emma',
  'mia',
  'johanna',
  'franziska',
  'eva',
  'lea',
  'maja',
  'heike',
  'birgit',
  'karin',
  'ursula',
  'melanie',
  'vanessa',
  'nadja',
  'britta',
  'silke',
  'kandidatin',
  'sprecherin',
  'moderatorin',
];

export function detectSpeakerGender(speakerName: string): 'male' | 'female' {
  const normalized = speakerName.toLowerCase();
  if (FEMALE_MARKERS.some((marker) => normalized.includes(marker))) {
    return 'female';
  }
  return 'male';
}

export function detectAcousticProfile(
  contextText: string,
  teilNumber: number
): { acoustic: AcousticProfile; chime: ChimeType } {
  if (teilNumber === 4) {
    return { acoustic: 'radio', chime: 'radio_jingle' };
  }
  const lower = contextText.toLowerCase();

  // Radio announcements / traffic / weather spots (e.g. Teil 1 radio items)
  if (
    /radio|verkehrsfunk|lokalradio|radiodurchsage|radioinformation|radiospot|reisewetterbericht/.test(
      lower
    )
  ) {
    return { acoustic: 'radio', chime: 'radio_jingle' };
  }

  // Airport, train, store, venue, and public loudspeaker PA announcements
  if (
    /durchsage|bahnhof|bahnsteig|zug|s-bahn|u-bahn|flughafen|flug|kantine|supermarkt|kaufhaus|möbelhaus|sportgeschäft|elektronikgeschäft|geschäft|bürogebäude|museum|messe|berufsmesse|stadion|kaufzentrum|bibliothek|rathaus|theater|bürgerhaus|stadtteilzentrum|fitnessstudio|bergbahn|talstation|nationalpark|informationszentrum|naturschutzgebiet|stadtwerke|verkehrsbetriebe|abendschule|stadtfest|ankündigung/.test(
      lower
    )
  ) {
    return { acoustic: 'pa', chime: 'pa_ding_dong' };
  }

  // Telephone, answering machine, mailbox, and mobile voice messages
  if (
    /anrufbeantworter|mailbox|sprachnachricht|telefon|anruf|praxisansage|büroansage|servicehotline|kundenservice|paketshop|ansage|nachricht/.test(
      lower
    )
  ) {
    return { acoustic: 'phone', chime: 'voicemail_beep' };
  }

  if (teilNumber === 1) {
    return { acoustic: 'phone', chime: 'voicemail_beep' };
  }
  return { acoustic: 'clean', chime: 'exam_chime' };
}

export function detectTeil2Scene(titleOrInstruction: string): {
  acoustic: AcousticProfile;
  ambience: AmbienceScene;
} {
  const lower = titleOrInstruction.toLowerCase();
  if (/radio|radioreportage|rundfunk|sendung/.test(lower)) {
    return { acoustic: 'radio', ambience: 'radio' };
  }
  if (/durchsage|bahnhof|flughafen|stadtrundfahrt|lautsprecher/.test(lower)) {
    return { acoustic: 'pa', ambience: 'pa' };
  }
  return { acoustic: 'clean', ambience: 'hall' };
}

export function detectTeil3Scene(titleOrTranscript: string): AmbienceScene {
  const lower = titleOrTranscript.toLowerCase();
  if (/bahnhof|zug|flughafen|haltestelle|u-bahn|s-bahn|café|kaffee/.test(lower)) {
    return /bahnhof|zug|flughafen|haltestelle/.test(lower) ? 'pa' : 'cafe';
  }
  if (/büro|abteilung|kolleg|konferenz|wohnzimmer|küche/.test(lower)) {
    return 'cafe';
  }
  return 'cafe';
}

const GERMAN_MONTHS =
  'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jänner';

const ORDINAL_INFLECTED_PREPS =
  /^(?:am|ab|seit|bis|vom|zum|im|den|dem|des|beim|jeden|nächsten|letzten|ersten|auf\s+den|auf\s+dem|für\s+den|seit\s+dem|ab\s+dem|in\s+der)$/i;

function germanOrdinal(n: number, inflectedN: boolean): string {
  const unitsStem = [
    '',
    'erste',
    'zweite',
    'dritte',
    'vierte',
    'fünfte',
    'sechste',
    'siebte',
    'achte',
    'neunte',
    'zehnte',
    'elfte',
    'zwölfte',
    'dreizehnte',
    'vierzehnte',
    'fünfzehnte',
    'sechzehnte',
    'siebzehnte',
    'achtzehnte',
    'neunzehnte',
  ];
  const cardUnits = [
    '',
    'ein',
    'zwei',
    'drei',
    'vier',
    'fünf',
    'sechs',
    'sieben',
    'acht',
    'neun',
  ];
  const tensSte = [
    '',
    '',
    'zwanzigste',
    'dreißigste',
    'vierzigste',
    'fünfzigste',
    'sechzigste',
    'siebzigste',
    'achtzigste',
    'neunzigste',
  ];

  let stem = '';
  if (n >= 1 && n <= 19) {
    stem = unitsStem[n];
  } else if (n >= 20 && n <= 99) {
    const u = n % 10;
    const t = Math.floor(n / 10);
    stem = u === 0 ? tensSte[t] : `${cardUnits[u]}und${tensSte[t]}`;
  } else {
    return `${n}.`;
  }
  return inflectedN ? `${stem}n` : stem;
}

const GERMAN_ACRONYM_MAP: Record<string, string> = {
  ICE: 'I-C-E',
  LH: 'L-H',
  RE: 'R-E',
  FSJ: 'F-S-J',
  WG: 'W-G',
  KI: 'K-I',
  IT: 'I-T',
  SMS: 'S-M-S',
  AG: 'A-G',
  CNC: 'C-N-C',
  PKW: 'P-K-W',
  LKW: 'L-K-W',
  VHS: 'V-H-S',
  ÖBB: 'Ö-B-B',
  ADAC: 'A-D-A-C',
  DJH: 'D-J-H',
  GPS: 'G-P-S',
  EU: 'E-U',
  DVD: 'D-V-D',
  CD: 'C-D',
  WLAN: 'W-LAN',
};

function formatPhoneDigitsForSpeech(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length <= 2) return clean;
  if (clean.startsWith('0') && clean.length <= 4) {
    return `0 ${clean.slice(1)}`;
  }
  const parts: string[] = [];
  let idx = 0;
  if (clean.startsWith('0') && clean.length >= 5) {
    parts.push('0');
    idx = 1;
  }
  while (idx < clean.length) {
    const remaining = clean.length - idx;
    if (remaining === 3) {
      parts.push(clean.slice(idx, idx + 3));
      idx += 3;
    } else if (remaining >= 4 && idx === 1 && parts[0] === '0') {
      const take = remaining >= 7 ? 3 : 2;
      parts.push(clean.slice(idx, idx + take));
      idx += take;
    } else {
      parts.push(clean.slice(idx, idx + 2));
      idx += 2;
    }
  }
  return parts.join(' ');
}

export function normalizeGermanForSpeech(rawText: string): string {
  const monthRegex = new RegExp(
    `(?:\\b(am|ab|seit|bis|vom|zum|im|den|dem|des|beim|jeden|nächsten|letzten|ersten)\\s+)?\\b(\\d{1,2})\\.\\s+(${GERMAN_MONTHS})\\b`,
    'gi'
  );

  return (
    rawText
      // Chemical & technical notation
      .replace(/\bCO[₂2]\b/g, 'C-O-zwei')
      .replace(/\b3-?D\b/g, 'Drei-D')
      // Spoken German dates DD.MM.YYYY and DD.MM.
      .replace(
        /\b(?:(am|ab|seit|bis|vom|zum|im|den|dem|des)\s+)?(\d{1,2})\.(\d{1,2})\.(?:(\d{4}))?(?!\d)/gi,
        (match, prep: string | undefined, dStr: string, mStr: string, yStr: string | undefined) => {
          const day = Number(dStr);
          const month = Number(mStr);
          if (day < 1 || day > 31 || month < 1 || month > 12) return match;
          const inflected = prep ? ORDINAL_INFLECTED_PREPS.test(prep.trim()) : false;
          const dayWord = germanOrdinal(day, inflected);
          const monthWord = germanOrdinal(month, inflected);
          const prefix = prep ? `${prep} ` : '';
          return yStr ? `${prefix}${dayWord} ${monthWord} ${yStr}` : `${prefix}${dayWord} ${monthWord}`;
        }
      )
      // Day + German month names (e.g. "am 14. Mai", "1. Juni")
      .replace(monthRegex, (match, prep: string | undefined, dStr: string, monthName: string) => {
        const day = Number(dStr);
        if (day < 1 || day > 31) return match;
        const inflected = prep ? ORDINAL_INFLECTED_PREPS.test(prep.trim()) : false;
        const ordinal = germanOrdinal(day, inflected);
        return prep ? `${prep} ${ordinal} ${monthName}` : `${ordinal} ${monthName}`;
      })
      // Contextual ordinals before nouns ("im 2. Stock", "1. Etage", "3. Platz", "zum 50. Mal")
      .replace(
        /\b(?:(im|am|den|dem|zum|vom|beim|auf\s+den|auf\s+dem|für\s+den|in\s+der|seit\s+dem|ab\s+dem)\s+)?(\d{1,2})\.\s*(Stock(?:werk)?|Etage|Platz|Mal|Teil|Jahrhundert|Klasse|Reihe|Preis|Rang|Abschnitt|Kapitel|Semester|Geburtstag|Tag|Monat)\b/gi,
        (match, prep: string | undefined, nStr: string, noun: string) => {
          const num = Number(nStr);
          if (num < 1 || num > 99) return match;
          const inflected = prep ? ORDINAL_INFLECTED_PREPS.test(prep.trim()) : true;
          const ordinal = germanOrdinal(num, inflected);
          return prep ? `${prep} ${ordinal} ${noun}` : `${ordinal} ${noun}`;
        }
      )
      // Times with "Uhr" and bare HH:MM
      .replace(/\b(\d{1,2}):(\d{2})\s*Uhr\b/gi, (_, h: string, m: string) =>
        m === '00' ? `${Number(h)} Uhr` : `${Number(h)} Uhr ${Number(m)}`
      )
      .replace(/\b(\d{1,2}):(\d{2})\b/g, (match, h: string, m: string) => {
        const hh = Number(h);
        const mm = Number(m);
        if (hh > 23 || mm > 59) return match;
        return m === '00' ? `${hh} Uhr` : `${hh} Uhr ${mm}`;
      })
      // Phone / service numbers with hyphens or slashes (e.g. 0800-554433, 030/123456)
      .replace(/\b(0\d{1,4})\s*[-/]\s*(\d{3,}(?:\s*[-/ ]\s*\d{2,})*)\b/g, (_, area: string, rest: string) => {
        return `${formatPhoneDigitsForSpeech(area)}, ${formatPhoneDigitsForSpeech(rest)}`;
      })
      // Thousands dot removal in integers like 1.400 or 10.000
      .replace(/\b(\d{1,3})\.(\d{3})(?!\d|\.)/g, '$1$2')
      .replace(/\b(\d{1,3})\.(\d{3})(?!\d|\.)/g, '$1$2')
      // Spoken German prices with cents ("19,50 €", "0,90 Euro")
      .replace(/\b(\d{1,5})[,.](\d{2})\s*(?:€|Euro\b)/gi, (_, eur: string, ct: string) => {
        const eNum = Number(eur);
        const cNum = Number(ct);
        if (eNum === 0) return `${cNum} Cent`;
        if (cNum === 0) return `${eNum} Euro`;
        return `${eNum} Euro ${cNum}`;
      })
      // Units & currency
      .replace(/(\d+(?:,\d+)?)\s*°\s*C\b/g, '$1 Grad Celsius')
      .replace(/(\d+(?:,\d+)?)\s*(?:m²|qm\b)/gi, '$1 Quadratmeter')
      .replace(/(\d+(?:,\d+)?)\s*km\/h\b/gi, '$1 Kilometer pro Stunde')
      .replace(/(\d+(?:,\d+)?)\s*km\b/g, '$1 Kilometer')
      .replace(/(\d+(?:,\d+)?)\s*kg\b/g, '$1 Kilogramm')
      .replace(/(\d+(?:,\d+)?)\s*%/g, '$1 Prozent')
      .replace(/(\d+)\s*€/g, '$1 Euro')
      // Spoken German decimals ("3,5" -> "3 Komma 5")
      .replace(/\b(\d+),(\d+)\b/g, '$1 Komma $2')
      .replace(/\s+&\s+/g, ' und ')
      // Standard German abbreviations
      .replace(/\bz\.\s*B\./g, 'zum Beispiel')
      .replace(/\bd\.\s*h\./g, 'das heißt')
      .replace(/\bu\.\s*a\./g, 'unter anderem')
      .replace(/\busw\./g, 'und so weiter')
      .replace(/\bbzw\./g, 'beziehungsweise')
      .replace(/\bca\./g, 'zirka')
      .replace(/\bvgl\./g, 'vergleiche')
      .replace(/\binkl\./g, 'inklusive')
      .replace(/\bzzgl\./g, 'zuzüglich')
      .replace(/\bevtl\./g, 'eventuell')
      .replace(/\bggf\./g, 'gegebenenfalls')
      .replace(/\bmax\./g, 'maximal')
      .replace(/\bmind\./g, 'mindestens')
      .replace(/\bNr\./g, 'Nummer')
      .replace(/\bMin\./g, 'Minuten')
      .replace(/\bStd\./g, 'Stunden')
      .replace(/\bTel\./g, 'Telefon')
      .replace(/\bDr\./g, 'Doktor')
      .replace(/\bProf\./g, 'Professor')
      .replace(/\bMio\./g, 'Millionen')
      .replace(/\bMrd\./g, 'Milliarden')
      // Standalone uppercase German acronyms (case-sensitive)
      .replace(
        /\b(ICE|LH|RE|FSJ|WG|KI|IT|SMS|AG|CNC|PKW|LKW|VHS|ÖBB|ADAC|DJH|GPS|EU|DVD|CD|WLAN)\b/g,
        (tok) => GERMAN_ACRONYM_MAP[tok] ?? tok
      )
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * Adds natural German spoken rhythm (micro-pauses at discourse shifts and
 * subtle, non-altering conversational fillers such as „Also…“, „Hm, ja…“,
 * „Wissen Sie…“ in multi-turn dialogues) so speech flows organically.
 */
export function naturalizeSpokenText(
  rawText: string,
  options: {
    mode: 'dialogue' | 'monologue' | 'announcement' | 'narrator';
    turnIndex?: number;
    prevTurnText?: string;
    isFirstSpeakerTurn?: boolean;
    isFormal?: boolean;
  }
): string {
  let text = normalizeGermanForSpeech(rawText);
  if (!text) return text;

  if (options.mode === 'narrator') {
    return text;
  }

  // Insert subtle rhetorical breathing pauses before contrasting/transition words when mid-sentence
  text = text.replace(
    /([^\s,.!?;:–—-])\s+(aber|allerdings|eigentlich|andererseits|übrigens|deshalb|trotzdem)\b/gi,
    '$1, $2'
  );

  if (options.mode === 'dialogue') {
    const turnIdx = options.turnIndex ?? 0;
    const prevEndsWithQuestion = Boolean(options.prevTurnText?.trim().endsWith('?'));
    const alreadyHasOpener =
      /^(ja|nein|na ja|also|hm|hmm|ach|genau|stimmt|richtig|naja|tja|nun|klar|ehrlich|wissen sie|weißt du|guten|hallo|herzlich)/i.test(
        text
      );

    // Lightly add authentic conversational fillers / thinking starters on select turns
    // without changing any factual meaning or exam answers.
    if (turnIdx > 0 && !options.isFirstSpeakerTurn && !alreadyHasOpener && text.length > 22) {
      const hash = text.split('').reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, turnIdx);
      const lower = text.toLowerCase();
      const isContrast = /\b(aber|allerdings|nein|nicht|problem|schwierig|anders|leider)\b/.test(lower);

      if (prevEndsWithQuestion) {
        if (hash % 3 === 0) {
          text = `Also… ${text}`;
        } else if (hash % 3 === 1) {
          text = `Hm, ja… ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
        }
      } else if (hash % 3 === 0) {
        if (isContrast) {
          text = `Na ja… ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
        } else if (options.isFormal && hash % 2 === 0) {
          text = `Wissen Sie… ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
        } else {
          text = `Also… ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
        }
      }
    }

    // Soften abrupt mid-thought pivots with a brief natural ellipsis pause
    text = text.replace(/\s+–\s+/g, ' … ');
  } else if (options.mode === 'monologue') {
    text = text.replace(/\s+–\s+/g, ' … ');
  }

  return text.replace(/\s+/g, ' ').trim();
}

export interface ProsodyChunk {
  spokenText: string;
  pauseAfterMs: number;
  rateFactor: number;
}

/**
 * Splits longer passages into natural sentence and major-clause chunks,
 * assigning realistic micro-pauses (250ms-600ms) and subtle speaking-rate
 * variations (0.95x-1.05x) to avoid robotic run-on TTS delivery.
 */
export function splitTextIntoProsodyChunks(
  spokenText: string,
  seedOffset: number = 0
): ProsodyChunk[] {
  const cleaned = spokenText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  // Split at sentence endings (. ! ?) first
  const rawSentences = cleaned
    .split(/(?<=[.!?…])\s+(?=[A-ZÄÖÜ„"0-9a-zäöüß])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const pieces: Array<{ text: string; isSentenceEnd: boolean }> = [];
  for (const sentence of rawSentences) {
    if (sentence.length > 125) {
      // Split long multi-clause sentences cleanly at conjunction/semicolon boundaries
      const subClauses = sentence
        .split(/(?<=[;,:])\s+(?=(?:aber|allerdings|und|denn|weil|obwohl|während|deshalb|trotzdem)\b)/i)
        .map((c) => c.trim())
        .filter(Boolean);
      subClauses.forEach((clause, idx) => {
        pieces.push({
          text: clause,
          isSentenceEnd: idx === subClauses.length - 1,
        });
      });
    } else {
      pieces.push({ text: sentence, isSentenceEnd: true });
    }
  }

  const ratePalette = [0.96, 1.02, 0.98, 1.04, 0.95, 1.01, 0.99, 1.05];
  return pieces.map((piece, idx) => {
    const hash = piece.text
      .split('')
      .reduce((acc, ch) => (acc * 17 + ch.charCodeAt(0)) >>> 0, seedOffset + idx * 13);
    let rateFactor = ratePalette[hash % ratePalette.length];
    if (piece.text.endsWith('?')) {
      rateFactor = Math.min(1.05, Number((rateFactor + 0.02).toFixed(2)));
    } else if (piece.text.length > 110) {
      rateFactor = Math.max(0.95, Number((rateFactor - 0.02).toFixed(2)));
    }

    let pauseAfterMs = 0;
    if (idx < pieces.length - 1) {
      if (!piece.isSentenceEnd) {
        pauseAfterMs = 270 + (hash % 7) * 15; // 270-360ms clause micro-pause
      } else if (piece.text.endsWith('?') || piece.text.endsWith('…')) {
        pauseAfterMs = 480 + (hash % 5) * 30; // 480-600ms reflective/question pause
      } else {
        pauseAfterMs = 360 + (hash % 6) * 30; // 360-510ms sentence micro-pause
      }
    }

    return {
      spokenText: piece.text,
      pauseAfterMs,
      rateFactor,
    };
  });
}

/**
 * Derives turn-level vocal intent / emotion style cues from punctuation and German lexical markers
 * so multi-speaker dialogues express natural engagement, hesitation, warmth, or mild skepticism.
 */
export function inferTurnEmotionStyle(
  text: string,
  baseStyle: string,
  context: 'dialogue' | 'radio' | 'monologue' | 'phone' | 'pa'
): string {
  const lower = text.toLowerCase();

  if (context === 'phone') {
    if (/notfall|dringend|leider|geschlossen|störung|ausfall/.test(lower)) {
      return `${baseStyle} Calm, polite, empathetic informative tone.`;
    }
    return `${baseStyle} Friendly, clear, natural everyday telephone manner.`;
  }

  if (context === 'pa') {
    return `${baseStyle} Crisp, authoritative yet natural German public announcement cadence with clear pauses before numbers and platforms.`;
  }

  if (context === 'monologue') {
    if (text.includes('!')) {
      return `${baseStyle} Warm, welcoming, enthusiastic tour-guide delivery with engaging inflection.`;
    }
    return `${baseStyle} Natural, unhurried spoken delivery with gentle conversational emphasis on key facts.`;
  }

  // Dialogue or Radio Discussion
  if (text.includes('?')) {
    return `${baseStyle} Curious, genuinely inquisitive tone with natural upward conversational inflection.`;
  }
  if (/\b(leider|schade|problem|schwierig|kritik|sorge|nachteil|teuer|stress)\b/.test(lower)) {
    return `${baseStyle} Thoughtful, slightly concerned or mildly skeptical tone, natural speaking rhythm with subtle hesitation.`;
  }
  if (/\b(super|toll|wunderbar|genau|auf jeden fall|freue|begeistert|vorteil|perfekt)\b/.test(lower) || text.includes('!')) {
    return `${baseStyle} Warm, animated, genuinely engaged tone with natural smiling inflection.`;
  }
  if (/\b(eigentlich|vielleicht|einerseits|andererseits|kommt drauf an|meiner meinung)\b/.test(lower)) {
    return `${baseStyle} Reflective, balanced conversational tone as if thinking aloud naturally.`;
  }

  return `${baseStyle} Relaxed, authentic conversational pacing with natural sentence-ending drop.`;
}

interface ParsedTurn {
  speakerName: string;
  text: string;
}

export function parseDialogueTurns(transcript: string): ParsedTurn[] {
  const lines = transcript
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const turns: ParsedTurn[] = [];
  for (const line of lines) {
    const match = line.match(/^([A-ZÄÖÜ][A-Za-zÄÖÜäöüß.\s-]{1,32}):\s+(.+)$/);
    if (match) {
      turns.push({
        speakerName: match[1].trim(),
        text: match[2].trim(),
      });
    } else if (turns.length > 0) {
      turns[turns.length - 1].text += ` ${line}`;
    } else {
      turns.push({ speakerName: 'Sprecher', text: line });
    }
  }
  return turns;
}

export interface ParsedTeil1Item {
  number: number;
  situation: string;
  text: string;
}

export function parseTeil1Items(transcript: string): ParsedTeil1Item[] {
  const regex = /Nummer\s+(\d+)\s*(?:\(([^)]+)\))?\s*\r?\n([\s\S]*?)(?=\r?\n\s*Nummer\s+\d+\b|$)/gi;
  const items: ParsedTeil1Item[] = [];
  let match: RegExpExecArray | null = regex.exec(transcript);
  while (match) {
    items.push({
      number: Number(match[1]),
      situation: (match[2] || '').trim(),
      text: match[3].trim(),
    });
    match = regex.exec(transcript);
  }
  if (items.length === 0 && transcript.trim()) {
    items.push({ number: 1, situation: '', text: transcript.trim() });
  }
  return items;
}

function makeNarratorSegment(text: string, displayLabel: string, cacheKey?: string): SpeechSegment {
  return {
    kind: 'speech',
    text,
    spokenText: normalizeGermanForSpeech(text),
    speakerName: 'Prüfungsansager',
    role: 'narrator',
    gender: 'male',
    stylePrompt:
      'Formal, clear, calm official German Goethe-Institut exam narrator voice with standard High German pronunciation.',
    acoustic: 'clean',
    ambience: 'none',
    displayLabel,
    voiceName: 'Fenrir',
    cacheKey,
  };
}

export function assignVoiceForSpeaker(
  speakerName: string,
  indexInCast: number,
  isTeil4: boolean
): {
  role: SpeakerRole;
  gender: 'male' | 'female';
  voiceName: GeminiVoiceName;
  stylePrompt: string;
} {
  const gender = detectSpeakerGender(speakerName);
  const lower = speakerName.toLowerCase();

  // Subtle D-A-CH regional variety for ÖSD / Goethe authenticity while preserving crystal-clear A1 speech
  const nameHash = speakerName
    .split('')
    .reduce((acc, ch) => (acc * 33 + ch.charCodeAt(0)) >>> 0, indexInCast + 7);
  const regionalNuance =
    indexInCast === 2 || (indexInCast === 1 && nameHash % 3 === 0)
      ? 'Subtle warm Austrian-tinged Standard German (ÖSD A1 clarity, natural Viennese melody).'
      : indexInCast === 1 && nameHash % 3 === 1
      ? 'Subtle Southern German / Munich Standard German warmth, crisp everyday pronunciation.'
      : 'Natural modern Standard German (de-DE).';

  if (isTeil4 && (lower.includes('moderator') || indexInCast === 0)) {
    return {
      role: 'moderator',
      gender,
      voiceName: gender === 'female' ? 'Zephyr' : 'Charon',
      stylePrompt:
        'Polished, warm German public radio host moderating a live studio discussion effortlessly.',
    };
  }

  if (isTeil4) {
    const guestRole: SpeakerRole = indexInCast === 1 ? 'guest_1' : 'guest_2';
    const voiceName: GeminiVoiceName =
      indexInCast === 1
        ? gender === 'female'
          ? 'Kore'
          : 'Puck'
        : gender === 'female'
        ? 'Zephyr'
        : 'Fenrir';
    return {
      role: guestRole,
      gender,
      voiceName,
      stylePrompt: `Articulate radio discussion guest speaking spontaneously and naturally. ${regionalNuance}`,
    };
  }

  const dialogueRole: SpeakerRole = indexInCast % 2 === 0 ? 'speaker_a' : 'speaker_b';
  const voiceName: GeminiVoiceName =
    indexInCast % 2 === 0
      ? gender === 'female'
        ? 'Kore'
        : 'Puck'
      : gender === 'female'
      ? 'Zephyr'
      : 'Charon';

  return {
    role: dialogueRole,
    gender,
    voiceName,
    stylePrompt: `Natural everyday German conversational tone, clear A1 rhythm. ${regionalNuance}`,
  };
}

/**
 * Formats generic dialogue or text (e.g. Sprechen Teil 1 Kandidat A / B) into multi-voice segments.
 */
export function buildDialogueOrTextSequence(
  text: string,
  titleLabel: string = 'Audio'
): AudioSequenceSegment[] {
  const turns = parseDialogueTurns(text);
  const distinctSpeakers = new Set(turns.map((t) => t.speakerName));
  if (distinctSpeakers.size >= 2) {
    const order = Array.from(distinctSpeakers);
    return turns.flatMap((turn, idx) => {
      const spIdx = order.indexOf(turn.speakerName);
      const gender = detectSpeakerGender(turn.speakerName);
      const spokenText = naturalizeSpokenText(turn.text, {
        mode: 'dialogue',
        turnIndex: idx,
        prevTurnText: idx > 0 ? turns[idx - 1].text : undefined,
        isFirstSpeakerTurn: idx === 0,
      });
      const seg: SpeechSegment = {
        kind: 'speech',
        text: turn.text,
        spokenText,
        speakerName: turn.speakerName,
        role: spIdx % 2 === 0 ? 'speaker_a' : 'speaker_b',
        gender: spIdx === 1 && gender === 'male' ? 'female' : gender,
        stylePrompt: inferTurnEmotionStyle(spokenText, 'Natural German dialogue speaker.', 'dialogue'),
        acoustic: 'clean',
        ambience: 'none',
        displayLabel: turn.speakerName,
        voiceName: spIdx % 2 === 0 ? 'Puck' : 'Kore',
      };
      return idx < turns.length - 1
        ? [seg, { kind: 'pause', durationMs: turn.text.trim().endsWith('?') ? 210 : 290, ambience: 'none' } as PauseSegment]
        : [seg];
    });
  }

  return [
    {
      kind: 'speech',
      text,
      spokenText: normalizeGermanForSpeech(text),
      speakerName: titleLabel,
      role: 'speaker_a',
      gender: 'female',
      stylePrompt: 'Clear German speech at steady A1 pace.',
      acoustic: 'clean',
      ambience: 'none',
      displayLabel: titleLabel,
      voiceName: 'Kore',
    },
  ];
}
