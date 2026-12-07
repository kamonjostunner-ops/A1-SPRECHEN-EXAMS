export type ExamModuleType = 'OSD_SPRECHEN' | 'SPRECHEN';

export interface ExamModuleInfo {
  type: ExamModuleType;
  displayName: string;
  germanName: string;
  defaultDurationMinutes: number;
  maxPoints: number;
}

export const EXAM_MODULES: Record<ExamModuleType, ExamModuleInfo> = {
  SPRECHEN: {
    type: 'SPRECHEN',
    displayName: 'GOETHE SPRECHEN EXAMS',
    germanName: 'GOETHE SPRECHEN EXAMS',
    defaultDurationMinutes: 15,
    maxPoints: 100,
  },
  OSD_SPRECHEN: {
    type: 'OSD_SPRECHEN',
    displayName: 'ÖSD SPRECHEN EXAMS',
    germanName: 'ÖSD SPRECHEN EXAMS',
    defaultDurationMinutes: 15,
    maxPoints: 100,
  },
};

export interface SprechenTeil {
  teilNumber: number;
  title: string;
  instruction: string;
  promptContent: string;
  bulletPoints: string[];
  usefulPhrases: string[];
  sampleDialogueOrSpeech: string;
  sampleDialogueOrSpeechEn?: string;
  durationMinutes: number;
}

export interface ExamSet {
  serialNumber: string;
  title: string;
  subtitle: string;
  examBoard: string;
  theme: string;
  sprechenTeile: SprechenTeil[];
}

export interface ExamAttempt {
  id: string;
  serialNumber: string;
  examTitle: string;
  moduleName: ExamModuleType;
  score: number;
  maxScore: number;
  percentage: number;
  dateMillis: number;
}

export interface CriterionFeedback {
  name: string;
  score: string;
  commentary: string;
}

export interface ErrorCorrection {
  originalText: string;
  correctedText: string;
  explanation: string;
}

export interface ExamEvaluationResult {
  score: number;
  maxScore: number;
  percentage: number;
  cefrGrade: string;
  overallComment: string;
  criterionFeedback: CriterionFeedback[];
  errorCorrections: ErrorCorrection[];
  suggestionsForImprovement: string[];
}

export type EvaluationResult = ExamEvaluationResult;

export interface SpeakingTopic {
  id: number;
  germanTitle: string;
  englishTitle: string;
  category: string;
  introductionDe: string;
  introductionEn: string;
  structureDe: string;
  structureEn: string;
  experienceDe: string;
  experienceEn: string;
  homeCountryDe: string;
  homeCountryEn: string;
  advantagesDe: string;
  advantagesEn: string;
  disadvantagesDe: string;
  disadvantagesEn: string;
  opinionDe: string;
  opinionEn: string;
  conclusionDe: string;
  conclusionEn: string;
}

export interface VocabularyWord {
  id: number;
  topicNumber: number;
  topicName: string;
  subtopicName: string;
  germanWord: string;
  wordType: string;
  englishMeaning: string;
  exampleGerman: string;
  exampleEnglish: string;
}

export type AppLanguage = 'en' | 'de';
export type ThemeMode = 'day' | 'dark' | 'system';
export type AppColorTheme =
  | 'goethe_classic'
  | 'emerald_forest'
  | 'burgundy_velvet'
  | 'nordic_teal'
  | 'royal_amethyst';

export interface AppExamSettings {
  appLanguage: AppLanguage;
  themeMode: ThemeMode;
  colorTheme: AppColorTheme;
  fontSizeScale: number;
  fontStyleName: string;
  a4MarginMm: number;
  includeAnswerKeyInExport: boolean;
  strictExamTimer: boolean;
  ttsSpeed: number;
}

export type ExportScope = 'FULL_BOOKLET' | ExamModuleType | 'ANSWER_KEY';

export interface DownloadResult {
  success: boolean;
  fileName: string;
  blobUrl?: string;
  savedPathDescription: string;
  mimeType: string;
  fileSizeFormatted: string;
}
