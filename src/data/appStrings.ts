import { AppLanguage } from '../types/exam';

export const AppStrings = {
  appTitle: (_lang: AppLanguage) => 'A1 German Exams',
  appSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Goethe & ÖSD Certificate A1' : 'Goethe & ÖSD Zertifikat A1',
  heroTitle: (_lang: AppLanguage) => 'A1 German Exams — Goethe & ÖSD',
  heroDescription: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Master your A1 German exam with 3 Sprechen and 3 ÖSD Sprechen sets, authentic task cards, model dialogues, audio pronunciation, and printable A4 PDFs.'
      : 'Bereiten Sie sich mit 3 Sprechen- und 3 ÖSD-Sprechen-Prüfungssätzen, Aufgabenkarten, Musterdialogen, Audio-Wiedergabe und druckfertigen A4-PDFs auf Ihre A1-Prüfung vor.',
  searchPlaceholder: (lang: AppLanguage) =>
    lang === 'en' ? 'Search exam sets, topics, or serial...' : 'Prüfungssatz, Thema oder Seriennummer suchen...',
  noResultsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'No exam sets found' : 'Keine Prüfungssätze gefunden',
  startExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Start Exam' : 'Prüfung starten',
  viewSolutionsBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Solutions' : 'Lösungen',
  moduleSprechen: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking (Sprechen)' : 'Sprechen (Goethe A1)',
  moduleOsdSprechen: (_lang: AppLanguage) => 'ÖSD SPRECHEN EXAMS',
  selectModulePrompt: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Select Exam Module (Official A1 Timing)'
      : 'Prüfungsmodul wählen (Offizielle A1-Prüfungszeit)',
  dashboardCountLabel: (count: number, lang: AppLanguage) =>
    lang === 'en' ? `${count} Sets` : `${count} Sätze`,
  officialSolutionsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Official Solutions & Keys' : 'Offizielle Lösungen & Bewertung',
  modelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Model Answer / Sample Dialogue' : 'Musterlösung / Musterdialog',
  englishTranslationLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'English Translation' : 'Englische Übersetzung',
  navHome: (lang: AppLanguage) => (lang === 'en' ? 'Exams' : 'Prüfungen'),
  navSolutions: (lang: AppLanguage) => (lang === 'en' ? 'Solutions' : 'Lösungen'),
  navOsdSprechen: (_lang: AppLanguage) => 'ÖSD SPRECHEN EXAMS',
  navDownload: (lang: AppLanguage) => (lang === 'en' ? 'Download' : 'Export'),
  navSettings: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellung'),
  downloadTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Export & Print Center' : 'Export- & Druckzentrum',
  downloadSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 PDF & Word (DOCX) Booklets' : 'A4 PDF & Word (DOCX) Hefte',
  settingsTitle: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellungen'),
  settingsSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language, Theme, A4 & Agents' : 'Sprache, Design, A4 & Agenten',
  appLanguageSection: (lang: AppLanguage) =>
    lang === 'en' ? 'App Interface Language' : 'App-Sprache',
  appLanguageDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Switch interface controls between English and German.'
      : 'Steuerelemente zwischen Englisch und Deutsch umschalten.',
  themeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Appearance & Color Palette' : 'Erscheinungsbild & Farbschema',
  themeDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Choose Day/Dark mode and your preferred academic color scheme.'
      : 'Wählen Sie Tag-/Nachtmodus und Ihr akademisches Farbschema.',
  displayModeLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Display Mode' : 'Anzeigemodus',
  dayMode: (lang: AppLanguage) => (lang === 'en' ? 'Day' : 'Tag'),
  darkMode: (lang: AppLanguage) => (lang === 'en' ? 'Dark' : 'Dunkel'),
  systemMode: (lang: AppLanguage) => (lang === 'en' ? 'System' : 'System'),
  colorPaletteLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Academic Color Scheme' : 'Farbschema',
  activeThemeBadge: (lang: AppLanguage) => (lang === 'en' ? 'Active' : 'Aktiv'),
  fontSizeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Typography & Font Size' : 'Schriftgröße & Typografie',
  chooseFontSize: (lang: AppLanguage) =>
    lang === 'en' ? 'UI Font Scaling' : 'Schriftgrößen-Skalierung',
  fontStyleSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Preferred Font Family' : 'Schriftart',
  a4Section: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 Print & PDF Settings' : 'A4-Druck- & PDF-Einstellungen',
  a4Margins: (lang: AppLanguage) =>
    lang === 'en' ? 'Page Margin Width' : 'Seitenrand (mm)',
  strictTimerSwitch: (lang: AppLanguage) =>
    lang === 'en' ? 'Strict Exam Timer' : 'Strenger Prüfungs-Timer',
  strictTimerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Count down official 15-minute speaking timer during simulation.'
      : 'Zählt die offizielle 15-Minuten-Prüfungszeit während der Simulation herunter.',
  replicatorTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Exam Format Replicator' : 'Prüfungsformat-Generator',
  replicatorSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Create A1 Sprechen Variations' : 'A1 Sprechen-Aufgaben generieren',
  replicatorBannerTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Replicate Goethe / ÖSD A1 Exam Structure' : 'Goethe / ÖSD A1 Struktur replizieren',
  replicatorBannerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Paste any A1 Sprechen sample or cue card and generate a complete new A1 speaking practice set.'
      : 'Fügen Sie ein A1-Sprechen-Beispiel oder Themenkarten ein und erstellen Sie einen neuen A1-Prüfungssatz.',
  quickTemplateLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Quick Sample Templates' : 'Schnellvorlagen',
  pasteExampleLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Paste Exam Task or Topic Card' : 'Prüfungsaufgabe oder Themenkarte einfügen',
  replicateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Generate New A1 Exam Set' : 'Neuen A1-Prüfungssatz erstellen',
  replicatingProgress: (lang: AppLanguage) =>
    lang === 'en' ? 'Generating A1 Exam...' : 'A1-Prüfung wird erstellt...',
  replicatedExamTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Generated A1 Practice Set' : 'Generierter A1-Prüfungssatz',
  resultTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking Evaluation Report' : 'Sprechen-Auswertung',
  passingMarkNote: (pct: number, lang: AppLanguage) =>
    lang === 'en'
      ? `${pct}% achieved (Passing threshold: 60%)`
      : `${pct}% erreicht (Bestehensgrenze: 60 %)`,
  criteriaBreakdownTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Assessment Criteria Breakdown' : 'Bewertungskriterien im Detail',
  errorAnalysisTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language Corrections' : 'Sprachliche Korrekturen',
  ruleLabel: (lang: AppLanguage) => (lang === 'en' ? 'Tip / Rule:' : 'Regel / Hinweis:'),
  tipsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Tips for A1 Speaking Exam' : 'Tipps für die A1-Prüfung',
  speakingReferenceTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking Presentation & Card Topics' : 'Mündliche Themenkarten & Präsentation',
  speakingReferenceSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A1 Reference Outlines & Phrases' : 'A1 Gliederungen & Redemittel',
  vocabularyTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A1 Core Vocabulary' : 'A1 Kernwortschatz',
  vocabularySubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Essential Words & Example Sentences' : 'Wichtige Wörter & Beispielsätze',
  cancel: (lang: AppLanguage) => (lang === 'en' ? 'Cancel' : 'Abbrechen'),
  close: (lang: AppLanguage) => (lang === 'en' ? 'Close' : 'Schließen'),
  confirmSubmitBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit & Evaluate' : 'Abgeben & Bewerten',
  submitExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Finish & Evaluate' : 'Abschließen & Bewerten',
  submitDialogTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit A1 Speaking Exam?' : 'A1-Sprechen-Prüfung abschließen?',
  submitDialogBody: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Your speaking responses will be evaluated using Goethe / ÖSD A1 assessment criteria.'
      : 'Ihre mündlichen Antworten werden anhand der Goethe / ÖSD A1 Kriterien bewertet.',
  evaluatingMsg: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluating your A1 speaking performance...' : 'Ihre A1-Leistung wird bewertet...',
  officialModelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Official Model Solution' : 'Offizielle Musterlösung',
  aiTutorEvaluateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluate This Part (AI)' : 'Diesen Teil bewerten (KI)',
  speakingTranscriptLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Your Spoken Transcript / Practice Notes' : 'Ihr gesprochener Text / Übungsnotizen',
  speakingTranscriptHint: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Type what you would say in German or use the microphone to practice...'
      : 'Geben Sie Ihre deutsche Antwort ein oder nutzen Sie das Mikrofon zum Üben...',
  usefulPhrasesLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Useful Redemittel (Phrases)' : 'Nützliche Redemittel',
};
