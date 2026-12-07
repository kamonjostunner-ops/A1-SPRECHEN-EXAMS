import { SprechenTeil } from '../types/exam';

export interface SprechenFolieSpec {
  folieNumber: number;
  title: string;
  cue: string;
}

export interface SprechenOverviewRow {
  part: string;
  taskFormat: string;
  focus: string;
  duration: string;
  maxPoints: string;
}

export const SPRECHEN_FOLIEN: SprechenFolieSpec[] = [
  {
    folieNumber: 1,
    title: 'Aufgabenkarte / Thema nennen',
    cue: 'Nennen Sie das Thema und die Ausgangsfrage auf Ihrer Karte.',
  },
  {
    folieNumber: 2,
    title: 'Frage formulieren (W-Frage / Ja-Nein-Frage)',
    cue: 'Stellen Sie Ihrem Partner / Ihrer Partnerin eine klare, höfliche Frage zum Stichwort.',
  },
  {
    folieNumber: 3,
    title: 'Informationen geben & Details nennen',
    cue: 'Beantworten Sie die Frage mit konkreten Angaben (Zeit, Ort, Preis oder Alltagssituation).',
  },
  {
    folieNumber: 4,
    title: 'Nachfragen & Verstehen sichern',
    cue: 'Fragen Sie bei Bedarf nach („Wie bitte?“, „Wann genau?“).',
  },
  {
    folieNumber: 5,
    title: 'Höflicher Abschluss & Dank',
    cue: 'Bedanken Sie sich freundlich für die Auskunft („Vielen Dank!“).',
  },
];

export const SPRECHEN_TIMING = {
  versionCode: 'A1-Spr-2025',
  osdCode: '16360-SprA1',
  board: 'Goethe-Institut / ÖSD Zertifikat A1',
  prepMinutes: 0,
  examMinutes: 15,
  totalPoints: 100,
  passingPoints: 60,
  prepTimeLabel: 'Direkte Paar- oder Gruppenprüfung (ca. 15 Min.)',
  examDurationLabel: 'ca. 15 Min.',
  candidateMode: 'Paar- oder Gruppenprüfung',
};

export const SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Vorbereitung',
    taskFormat: 'Einweisung & Kartenwahl',
    focus: 'Kurze Orientierung im Prüfungsraum',
    duration: 'ca. 1 Min.',
    maxPoints: '—',
  },
  {
    part: 'Teil 1',
    taskFormat: 'Sich vorstellen',
    focus: 'Persönliche Angaben, Buchstabieren & Zahlen',
    duration: 'ca. 4 Min.',
    maxPoints: '30 Punkte',
  },
  {
    part: 'Teil 2',
    taskFormat: 'Informationen erfragen & geben',
    focus: 'Wortkarten / Alltagsfragen im Dialog',
    duration: 'ca. 5 Min.',
    maxPoints: '35 Punkte',
  },
  {
    part: 'Teil 3',
    taskFormat: 'Bitten formulieren & reagieren',
    focus: 'Bildkarten / Höfliche Bitten im Alltag',
    duration: 'ca. 6 Min.',
    maxPoints: '35 Punkte',
  },
];

export const SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Teil 1: Sich vorstellen (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby) + Buchstabieren & Zahlen.',
  'Teil 2: Um Informationen bitten und Informationen geben (Fragen zu Alltagsthemen stellen und beantworten).',
  'Teil 3: Bitten formulieren und darauf reagieren (höfliche Bitten mit „Können Sie bitte…?“, „Darf ich…?“) sowie passende Antworten.',
  'Sprechen Sie klar, höflich und in vollständigen, einfachen A1-Sätzen mit Ihrem Partner / Ihrer Partnerin.',
];

export const SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Teil 1 (Sich vorstellen)',
    criteria: 'Erfüllung / Aussprache & Verständlichkeit',
    maxPts: 30,
    total: '30 Punkte',
  },
  {
    part: 'Teil 2 (Informationen erfragen & geben)',
    criteria: 'Aufgabenbewältigung / Frage & Antwort',
    maxPts: 35,
    total: '35 Punkte',
  },
  {
    part: 'Teil 3 (Bitten & Reaktionen)',
    criteria: 'Angemessenheit / Interaktion & Verständlichkeit',
    maxPts: 35,
    total: '35 Punkte',
  },
];

export const SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Stellen Sie sich kurz vor (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby). Buchstabieren Sie anschließend ein Wort und nennen Sie eine Zahl (z. B. Telefonnummer oder Hausnummer).';

export function getTeil2TopicLabel(teil: SprechenTeil | undefined, fallbackTheme: string): string {
  if (!teil) return fallbackTheme;
  const themeMatch = teil.promptContent.match(/Thema(?:karte)?\s*[:„"]\s*([^"\n“]+)/i);
  if (themeMatch && themeMatch[1]) {
    return themeMatch[1].trim();
  }
  return fallbackTheme;
}
