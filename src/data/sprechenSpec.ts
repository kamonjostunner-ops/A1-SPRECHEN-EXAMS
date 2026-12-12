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
  examName: 'ÖSD Zertifikat A1',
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

export const A2_SPRECHEN_TIMING = {
  versionCode: 'A2-Spr-2025',
  osdCode: '16360-SprA2',
  board: 'ÖSD Zertifikat A2',
  examName: 'ÖSD Zertifikat A2',
  prepMinutes: 10,
  examMinutes: 10,
  totalPoints: 20,
  passingPoints: 12,
  prepTimeLabel: 'Vorbereitung: 10 Min. · Prüfungsgespräch: ca. 10 Min.',
  examDurationLabel: 'ca. 10 Min.',
  candidateMode: 'Paarprüfung (oder Einzelprüfung mit Prüfer/in)',
};

export const A2_SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Aufgabe 1',
    taskFormat: 'Sich vorstellen (Gespräch über persönliche Themen)',
    focus: '5 aus 6 Themenblasen wählen, zusammenhängend sprechen & Nachfragen beantworten',
    duration: 'ca. 4–5 Min.',
    maxPoints: '10 Punkte',
  },
  {
    part: 'Aufgabe 2',
    taskFormat: 'Gemeinsam eine Aufgabe lösen (Aushandlungsgespräch)',
    focus: 'Mit 10 Min. Vorbereitungszeit anhand des Planungsrasters gemeinsam etwas planen',
    duration: 'ca. 5 Min.',
    maxPoints: '10 Punkte',
  },
];

export const A2_SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Aufgabe 1 (Sich vorstellen): Wählen Sie 5 der 6 Themenblasen und sprechen Sie zusammenhängend in ganzen A2-Sätzen. Beantworten Sie anschließend die Rückfragen (Mögliche Fragen).',
  'Aufgabe 2 (Gemeinsam eine Aufgabe lösen): Sie haben 10 Minuten Vorbereitungszeit. Planen Sie gemeinsam alle 4 Leitfragen der Tabelle.',
  'Begründen Sie Ihre Ideen mit Nebensätzen („weil“, „dass“, „wenn“) und verbinden Sie Sätze („deshalb“, „und“, „aber“).',
  'Bestehensgrenze: Mindestens 12 von 20 Punkten (60 %) für das Modul Sprechen auf Niveau CEFR A2.',
];

export const A2_SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Aufgabe 1 (Sich vorstellen)',
    criteria: 'Inhaltliche Angemessenheit, Flüssigkeit, Ausdruck & Korrektheit',
    maxPts: 10,
    total: '10 Punkte',
  },
  {
    part: 'Aufgabe 2 (Gemeinsam eine Aufgabe lösen)',
    criteria: 'Interaktion, Aushandlung, Vorschläge & sprachliche Mittel',
    maxPts: 10,
    total: '10 Punkte',
  },
];

export const A2_SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Ihre Gesprächspartnerin / Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin / Ihr Gesprächspartner stellt Ihnen dazu auch Fragen.';

export const OSD_A2_ANSWER_KEY_TIPS_EN: {
  title: string;
  subtitle: string;
  groups: AnswerSheetTipGroup[];
} = {
  title: 'ÖSD & CEFR A2 Exam Guide: How to Score High Marks',
  subtitle:
    'Essential A2 scoring strategies, connected sentence patterns, and negotiation grammar (Passing: 12 / 20 points · 60%)',
  groups: [
    {
      heading: '1. How to Score High Marks (ÖSD & CEFR A2 Criteria)',
      items: [
        {
          label: 'Cover 5 Out of 6 Topics in Connected Speech (Aufgabe 1)',
          detail:
            'Speak 3–4 connected sentences per bubble (not isolated facts). Link ideas with time, frequency, and personal reasons (e.g., "Seit zwei Jahren lerne ich Deutsch, weil es mir Spaß macht.").',
        },
        {
          label: 'Handle Follow-Up Questions Confidently (Mögliche Fragen)',
          detail:
            'Examiners always ask follow-up questions on your chosen topics ("Seit wann...?", "Wie oft...?", "Wohin...?"). Give full-sentence answers adding one extra detail.',
        },
        {
          label: 'Use the 10-Minute Prep & Discuss All 4 Rows (Aufgabe 2)',
          detail:
            'Do not rush through options. Make a suggestion for each row ("Wann?", "Wo?", "Wie?", "Was mitnehmen?"), ask your partner what they think ("Was denkst du / meinst du?"), react positively or offer an alternative, and summarize your plan at the end.',
        },
        {
          label: 'Balanced Turn-Taking',
          detail:
            'Neither dominate nor stay passive. Acknowledge your partner ("Ja, das finde ich eine gute Idee", "Das klingt super!") before adding your own idea.',
        },
      ],
    },
    {
      heading: '2. High-Scoring CEFR A2 Language Patterns',
      items: [
        {
          label: 'Expressing Preferences & Reasons (Aufgabe 1)',
          detail:
            '"Am liebsten... / Es macht mir Spaß, ... zu [Infinitiv] / Zweimal pro Woche... / Wichtig für meine Gesundheit ist... / Wir verstehen uns sehr gut."',
        },
        {
          label: 'Making Proposals (Aufgabe 2)',
          detail:
            '"Sollen wir zusammen...? / Ich denke, wir können... / Ich schlage vor, dass wir... / Ich würde lieber am Nachmittag... / Vielleicht können wir..."',
        },
        {
          label: 'Agreeing, Checking & Summarizing (Aufgabe 2)',
          detail:
            '"Ja, das passt gut! / Das hört sich gut an! / Wann hast du Zeit? / Was denkst du? / Hast du einen Vorschlag? / Dann haben wir alles geplant!"',
        },
      ],
    },
    {
      heading: '3. Notable A2 Grammar Points to Use',
      items: [
        {
          label: 'Subordinate Clauses (Verb at the End)',
          detail:
            'After "weil", "dass", and "wenn", send the conjugated verb to the end: "Ich schlage vor, dass wir Saft mitnehmen." / "Wenn das Wetter schlecht ist, feiern wir im Haus."',
        },
        {
          label: 'Infinitive Constructions ("es macht Spaß, ... zu ...")',
          detail:
            'Earn bonus A2 fluency points with "zu + infinitive": "Ich liebe es, neue Städte zu besichtigen." / "Es macht mir Spaß, neue Sprachen zu lernen."',
        },
        {
          label: 'Prepositions & Cases (auf / in / an / bei / mit + Dativ or Akkusativ)',
          detail:
            'Direction takes Akkusativ ("aufs Land fahren", "in eine Stadt", "an einen See"), while location takes Dativ ("im Park", "auf einem Spielplatz", "bei meiner Familie", "mit dem Bus").',
        },
      ],
    },
  ],
};

export function getSprechenSpec(isA2: boolean) {
  return isA2
    ? {
        level: 'A2' as const,
        timing: A2_SPRECHEN_TIMING,
        overviewRows: A2_SPRECHEN_OVERVIEW_ROWS,
        reglementItems: A2_SPRECHEN_REGLEMENT_ITEMS,
        rubricRows: A2_SPRECHEN_RUBRIC_ROWS,
        teil1TemplateText: A2_SPRECHEN_TEIL1_TEMPLATE_TEXT,
        answerKeyTipsEn: OSD_A2_ANSWER_KEY_TIPS_EN,
        perTaskMaxPoints: 10,
      }
    : {
        level: 'A1' as const,
        timing: SPRECHEN_TIMING,
        overviewRows: SPRECHEN_OVERVIEW_ROWS,
        reglementItems: SPRECHEN_REGLEMENT_ITEMS,
        rubricRows: SPRECHEN_RUBRIC_ROWS,
        teil1TemplateText: SPRECHEN_TEIL1_TEMPLATE_TEXT,
        answerKeyTipsEn: OSD_ANSWER_KEY_TIPS_EN,
        perTaskMaxPoints: 25,
      };
}


