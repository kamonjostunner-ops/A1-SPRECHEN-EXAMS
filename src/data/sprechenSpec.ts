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
  board: 'ÖSD Zertifikat A1',
  prepMinutes: 0,
  examMinutes: 10,
  totalPoints: 75,
  passingPoints: 45,
  prepTimeLabel: 'Paar- oder Einzelprüfung (insgesamt ca. 10 Min.)',
  examDurationLabel: 'ca. 10 Min.',
  candidateMode: 'Gesprächspartner & Kandidat/in',
};

export const SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Aufgabe 1',
    taskFormat: 'Über etwas sprechen (sich vorstellen)',
    focus: '4 aus 6 Themenblasen wählen & kurz vorstellen',
    duration: 'ca. 3 Min.',
    maxPoints: '25 Punkte',
  },
  {
    part: 'Aufgabe 2',
    taskFormat: 'Über etwas sprechen (Situationen beschreiben)',
    focus: '1 von 3 Bildern anhand von 4 Leitfragen beschreiben',
    duration: 'ca. 4 Min.',
    maxPoints: '25 Punkte',
  },
  {
    part: 'Aufgabe 3',
    taskFormat: 'Miteinander sprechen (in Alltagssituationen)',
    focus: 'Rollenspiel zur Situation des gewählten Bildes',
    duration: 'ca. 3 Min.',
    maxPoints: '25 Punkte',
  },
];

export const SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Aufgabe 1: Wählen Sie 4 Themen aus den 6 Themenblasen und sprechen Sie ein paar Sätze zu jedem Thema.',
  'Aufgabe 2: Wählen Sie 1 von 3 Bildern und beantworten Sie: Was sehen Sie? Wie viele Personen sehen Sie? Wo sind sie? Was machen sie?',
  'Aufgabe 3: Spielen Sie die Alltagssituation des gewählten Bildes gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
  'Sprechen Sie klar, höflich und in vollständigen, einfachen A1-Sätzen.',
];

export const SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Aufgabe 1 (Sich vorstellen)',
    criteria: 'Erfüllung / Aussprache & Verständlichkeit',
    maxPts: 25,
    total: '25 Punkte',
  },
  {
    part: 'Aufgabe 2 (Situationen beschreiben)',
    criteria: 'Bildbeschreibung anhand der 4 Leitfragen',
    maxPts: 25,
    total: '25 Punkte',
  },
  {
    part: 'Aufgabe 3 (Miteinander sprechen)',
    criteria: 'Interaktion & Alltagssituation im Rollenspiel',
    maxPts: 25,
    total: '25 Punkte',
  },
];

export const SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.';

export function getTeil2TopicLabel(teil: SprechenTeil | undefined, fallbackTheme: string): string {
  if (!teil) return fallbackTheme;
  const themeMatch = teil.promptContent.match(/Thema(?:karte)?\s*[:„"]\s*([^"\n“]+)/i);
  if (themeMatch && themeMatch[1]) {
    return themeMatch[1].trim();
  }
  return fallbackTheme;
}

export interface AnswerSheetTipGroup {
  heading: string;
  items: { label: string; detail: string }[];
}

export const OSD_ANSWER_KEY_TIPS_EN: {
  title: string;
  subtitle: string;
  groups: AnswerSheetTipGroup[];
} = {
  title: 'ÖSD & CEFR A1 Exam Guide: How to Score High Marks',
  subtitle:
    'Essential scoring tips, high-value German language patterns, and notable points (Passing: 45 / 75 points · 60%)',
  groups: [
    {
      heading: '1. How to Score High Marks (ÖSD & CEFR A1 Criteria)',
      items: [
        {
          label: 'Speak in Full A1 Sentences',
          detail:
            'Avoid one-word answers. Always give a subject and conjugated verb (e.g., "Ich wohne seit zwei Jahren in Wien" instead of just "Wien"). In Aufgabe 1, give 2–3 clear sentences per topic.',
        },
        {
          label: 'Cover All 4 Prompts in Aufgabe 2',
          detail:
            'Structure your picture description in order: (1) Objects/Setting ("Ich sehe..."), (2) People/Count/Clothes ("Es gibt zwei Personen..."), (3) Location ("Sie sind im/in der..."), and (4) Actions ("Sie sprechen vielleicht über...").',
        },
        {
          label: 'Active Interaction in Aufgabe 3',
          detail:
            'Greet politely ("Guten Tag!"), state a clear request ("Ich möchte gern..."), ask at least 2 practical questions (price, time, size, payment), react to your partner, and close with "Vielen Dank! Auf Wiedersehen!"',
        },
        {
          label: 'Stay Calm & Use Repair Phrases',
          detail:
            'If you do not understand a question, never stay silent. Say "Wie bitte?" or "Können Sie das bitte wiederholen?" — polite clarification earns interaction points.',
        },
      ],
    },
    {
      heading: '2. High-Scoring CEFR A1 Language Patterns',
      items: [
        {
          label: 'Personal Intro (Aufgabe 1)',
          detail:
            '"Ich heiße... / Ich komme aus... / Ich wohne in... / Von Beruf bin ich... / In meiner Freizeit [Verb] ich gern... / Am Wochenende..."',
        },
        {
          label: 'Picture Description (Aufgabe 2)',
          detail:
            '"Auf dem Bild sehe ich... / Links steht..., rechts sitzt... / Er/Sie trägt eine/einen/ein... / Sie sind in einem/einer... / Ich glaube, sie... / Sie möchten vielleicht..."',
        },
        {
          label: 'Everyday Roleplay (Aufgabe 3)',
          detail:
            '"Guten Tag! Ich hätte gern... / Wie viel kostet...? / Haben Sie auch...? / Wann beginnt...? / Kann ich mit Karte oder bar zahlen? / Können Sie das bitte buchstabieren?"',
        },
      ],
    },
    {
      heading: '3. Notable Grammar & Exam Points to Remember',
      items: [
        {
          label: 'Verb-Second Rule (V2)',
          detail:
            'When starting with time or place ("Am Morgen...", "Auf dem Bild..."), put the verb immediately next: "Am Morgen trinke ich Kaffee" (NOT "Am Morgen ich trinke...").',
        },
        {
          label: 'Accusative Case (sehen / tragen / kaufen)',
          detail:
            'Masculine singular nouns change from "ein/der" to "einen/den" after action verbs: "Ich sehe einen Mann", "Er trägt einen blauen Pullover", "Ich möchte einen Kaffee".',
        },
        {
          label: 'Spelling, Numbers & Politeness',
          detail:
            'Examiners often ask you to spell your name ("buchstabieren") or confirm phone numbers, prices, and times. Always use formal "Sie" (not "du") in shops, offices, hotels, and clinics.',
        },
      ],
    },
  ],
};

