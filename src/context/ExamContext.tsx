import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_EXAM_SETS, OSD_EXAM_SETS } from '../data/examSets';
import { OSD_A2_EXAM_SETS } from '../data/a2ExamSets';
import { AudioEngineMode, AudioPlayerState, audioPlayer } from '../services/audioPlayer';
import { ExamExportManager } from '../services/exportManager';
import { geminiService, GeneratorVisualMode } from '../services/geminiService';
import { preloadExamSetImages, preloadOsdImages } from '../services/osdImageCache';
import {
  AppExamSettings,
  AppLanguage,
  CandidateDetails,
  DownloadResult,
  EvaluationResult,
  ExamAttempt,
  ExamModuleType,
  ExamSet,
  ExportScope,
  isA2ExamSet,
} from '../types/exam';

const DEFAULT_CANDIDATE_DETAILS: CandidateDetails = {
  lastName: '',
  firstName: '',
  candidateId: '',
  birthDate: '',
  examCenter: '',
  examDate: '',
};

export type AppScreen =
  | 'DASHBOARD'
  | 'EXAM_RUNNER'
  | 'EXAM_EDITOR'
  | 'ANSWER_KEY'
  | 'OSD_SPRECHEN'
  | 'DOWNLOAD'
  | 'FORMAT_REPLICATION'
  | 'SETTINGS'
  | 'FEEDBACK_DETAIL'
  | 'SPEAKING_TOPICS'
  | 'VOCABULARY';

const DEFAULT_SETTINGS: AppExamSettings = {
  appLanguage: 'en',
  themeMode: 'day',
  colorTheme: 'goethe_classic',
  fontSizeScale: 1.0,
  fontStyleName: 'Default Sans',
  a4MarginMm: 15,
  includeAnswerKeyInExport: true,
  strictExamTimer: true,
  ttsSpeed: 1.0,
};

interface ExamContextType {
  currentScreen: AppScreen;
  navigateTo: (screen: AppScreen) => void;
  osdExamSets: ExamSet[];
  osdA2ExamSets: ExamSet[];
  allExamSets: ExamSet[];
  selectedExam: ExamSet;
  selectExam: (exam: ExamSet) => void;
  selectedModule: ExamModuleType;
  selectModule: (mod: ExamModuleType) => void;

  // Runner state
  currentPartIndex: number;
  setCurrentPartIndex: (index: number) => void;
  speakingSubmission: string;
  updateSpeakingSubmission: (text: string) => void;
  secondsRemaining: number;
  isTimerRunning: boolean;
  pauseOrResumeTimer: () => void;
  startExam: (exam: ExamSet, mod: ExamModuleType) => void;
  submitExam: () => Promise<void>;
  isEvaluating: boolean;
  latestEvaluation: EvaluationResult | null;

  // Audio state
  isAudioPlaying: boolean;
  currentPlayingAudioId: string | null;
  audioSpeed: number;
  setAudioSpeed: (s: number) => void;
  audioEngineMode: AudioEngineMode;
  setAudioEngineMode: (mode: AudioEngineMode) => void;
  studioTtsAvailable: boolean;
  audioStatus: AudioPlayerState;
  playAudio: (id: string, text: string) => void;
  stopAudio: () => void;
  pauseOrResumeAudio: () => void;
  setAudioLoopA: () => void;
  setAudioLoopB: () => void;
  clearAudioLoop: () => void;
  seekForward: (seconds?: number) => void;
  seekBackward: (seconds?: number) => void;
  seekToFraction: (fraction: number) => void;
  skipAudioPause: () => void;
  clearAudioError: () => void;

  // Answer key filter
  answerKeySelectedSerial: string;
  setAnswerKeySerial: (s: string) => void;
  answerKeySelectedModule: ExamModuleType;
  setAnswerKeyModule: (m: ExamModuleType) => void;

  // Settings & Lang
  settings: AppExamSettings;
  updateSettings: (newSettings: Partial<AppExamSettings>) => void;
  toggleLanguage: () => void;
  setLanguage: (lang: AppLanguage) => void;
  candidateDetails: CandidateDetails;
  updateCandidateDetails: (updates: Partial<CandidateDetails>) => void;

  // History & Attempts
  attempts: ExamAttempt[];

  // Replicator
  rawFormatInput: string;
  setRawFormatInput: (val: string) => void;
  replicationOutput: string;
  isReplicating: boolean;
  startFormatReplication: () => Promise<void>;

  // Download dialog
  downloadResult: DownloadResult | null;
  dismissDownloadResult: () => void;
  downloadPdf: (
    exam: ExamSet,
    scope?: ExportScope,
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadDirectPdf: (
    exam: ExamSet,
    scope?: ExportScope,
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadSolutionPdf: (exam: ExamSet, scope?: ExportScope) => Promise<DownloadResult>;
  downloadDocx: (
    exam: ExamSet,
    scope?: ExportScope,
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadHtml: (
    exam: ExamSet,
    scope?: ExportScope,
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadBatchPdf: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadOmnibusPdf: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadBatchDocx: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadBatchHtml: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadBatchZip: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean,
    onProgress?: (status: string) => void
  ) => Promise<DownloadResult>;
  downloadAudioTrack: (fileName: string, transcript: string) => DownloadResult;

  // Exam Editor & AI Generator Engine
  updateExamSet: (updated: ExamSet) => void;
  addExamSet: (newExam: ExamSet, makeActive?: boolean) => void;
  deleteExamSet: (serialNumber: string) => void;
  generateAiExamSet: (
    themePrompt: string,
    visualMode: GeneratorVisualMode
  ) => Promise<ExamSet>;
  resetExamSetToDefault: (serialNumber: string) => void;
  resetAllExamsToDefault: () => void;
  createNewExamSet: () => ExamSet;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

function loadStoredSets(storageKey: string, defaults: ExamSet[]): ExamSet[] {
  try {
    let stored = localStorage.getItem(storageKey);
    let isUpgradeFromPriorVersion = false;
    // Migrate ONLY custom user sets from prior versions when v22 is initialized
    if (!stored && storageKey === 'a1_osd_exam_sets_v22') {
      stored =
        localStorage.getItem('a1_osd_exam_sets_v21') ||
        localStorage.getItem('a1_osd_exam_sets_v20') ||
        localStorage.getItem('a1_osd_exam_sets_v10') ||
        localStorage.getItem('a1_osd_exam_sets_v9') ||
        localStorage.getItem('a1_osd_exam_sets_v8') ||
        localStorage.getItem('a1_osd_exam_sets_v7') ||
        localStorage.getItem('a1_osd_exam_sets_v6') ||
        localStorage.getItem('a1_osd_exam_sets_v5');
      isUpgradeFromPriorVersion = Boolean(stored);
    }
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const defaultBySerial = new Map(defaults.map((d) => [d.serialNumber, d]));
        const hydrated = parsed.map((s: any) => {
          const def = defaultBySerial.get(s.serialNumber);
          return {
            serialNumber: s.serialNumber || def?.serialNumber || 'A1-SET',
            title: s.title || def?.title || '',
            subtitle: s.subtitle || def?.subtitle || '',
            examBoard: s.examBoard || def?.examBoard || 'ÖSD Zertifikat A1',
            theme: s.theme || def?.theme || '',
            level: s.level || def?.level,
            sprechenTeile:
              Array.isArray(s.sprechenTeile) && s.sprechenTeile.length > 0
                ? s.sprechenTeile.map((t: any, idx: number) => {
                    const defTeil = def?.sprechenTeile?.[idx];
                    return {
                      ...t,
                      instructionEn: t.instructionEn || defTeil?.instructionEn,
                      usefulPhrasesEn:
                        Array.isArray(t.usefulPhrasesEn) && t.usefulPhrasesEn.length > 0
                          ? t.usefulPhrasesEn
                          : defTeil?.usefulPhrasesEn,
                      sampleDialogueOrSpeechEn:
                        t.sampleDialogueOrSpeechEn || defTeil?.sampleDialogueOrSpeechEn,
                      images:
                        Array.isArray(t.images) && t.images.length > 0
                          ? t.images
                          : defTeil?.images,
                    };
                  })
                : def?.sprechenTeile || [],
          };
        });

        const customSets = hydrated.filter((h) => !defaultBySerial.has(h.serialNumber));
        if (isUpgradeFromPriorVersion) {
          // On schema upgrade, refresh built-in sets 1–20 with unique visuals & preserve custom sets
          return [...defaults, ...customSets];
        }

        const existingSerials = new Set(hydrated.map((h) => h.serialNumber));
        const missingDefaults = defaults.filter((d) => !existingSerials.has(d.serialNumber));
        const builtinOrdered = defaults.map(
          (d) => hydrated.find((h) => h.serialNumber === d.serialNumber) || d
        );
        return missingDefaults.length > 0
          ? [...builtinOrdered, ...customSets]
          : hydrated;
      }
    }
  } catch (e) {
    console.warn(`Failed to parse stored exam sets for ${storageKey}`, e);
  }
  return defaults;
}

export const ExamProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('DASHBOARD');
  const [osdExamSets, setOsdExamSets] = useState<ExamSet[]>(() =>
    loadStoredSets('a1_osd_exam_sets_v22', OSD_EXAM_SETS)
  );
  const [osdA2ExamSets, setOsdA2ExamSets] = useState<ExamSet[]>(() =>
    loadStoredSets('a2_osd_exam_sets_v1', OSD_A2_EXAM_SETS)
  );

  const allExamSets = useMemo(
    () => [...osdExamSets, ...osdA2ExamSets],
    [osdExamSets, osdA2ExamSets]
  );

  const [selectedExam, setSelectedExam] = useState<ExamSet>(
    () => osdExamSets[0] || OSD_EXAM_SETS[0]
  );
  const [selectedModule, setSelectedModule] = useState<ExamModuleType>('OSD_SPRECHEN');

  // Exam Runner State
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [speakingSubmission, setSpeakingSubmission] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(10 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [latestEvaluation, setLatestEvaluation] = useState<EvaluationResult | null>(null);

  // Audio State
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [currentPlayingAudioId, setCurrentPlayingAudioId] = useState<string | null>(null);
  const [audioSpeed, setAudioSpeedState] = useState(1.0);
  const [audioEngineMode, setAudioEngineModeState] = useState<AudioEngineMode>('instant');
  const userChoseEngineRef = React.useRef(false);
  const [studioTtsAvailable, setStudioTtsAvailable] = useState(false);
  const [audioStatus, setAudioStatus] = useState<AudioPlayerState>(() => audioPlayer.getState());

  // Answer Key State
  const [answerKeySelectedSerial, setAnswerKeySerial] = useState(
    () => osdExamSets[0]?.serialNumber || 'OSD-A1-SP-01'
  );
  const [answerKeySelectedModule, setAnswerKeyModule] = useState<ExamModuleType>('OSD_SPRECHEN');

  // Format Replicator State
  const [rawFormatInput, setRawFormatInput] = useState('');
  const [replicationOutput, setReplicationOutput] = useState('');
  const [isReplicating, setIsReplicating] = useState(false);

  // Download state
  const [downloadResult, setDownloadResult] = useState<DownloadResult | null>(null);

  // Settings
  const [settings, setSettings] = useState<AppExamSettings>(() => {
    try {
      const stored = localStorage.getItem('a1_exam_settings_v1');
      if (stored) {
        const parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
        if (!localStorage.getItem('a1_exam_settings_solutions_default_v1')) {
          parsed.includeAnswerKeyInExport = true;
          localStorage.setItem('a1_exam_settings_solutions_default_v1', '1');
          localStorage.setItem('a1_exam_settings_v1', JSON.stringify(parsed));
        }
        audioPlayer.setSpeed(parsed.ttsSpeed || 1.0);
        return parsed;
      }
      localStorage.setItem('a1_exam_settings_solutions_default_v1', '1');
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Attempts History
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => {
    try {
      const stored = localStorage.getItem('a1_exam_attempts_v1');
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed)
        ? parsed.filter(
            (a: any) =>
              a.moduleName === 'OSD_SPRECHEN' || a.moduleName === 'OSD_A2_SPRECHEN'
          )
        : [];
    } catch {
      return [];
    }
  });

  // Candidate Details
  const [candidateDetails, setCandidateDetails] = useState<CandidateDetails>(() => {
    try {
      const stored = localStorage.getItem('a1_candidate_details_v1');
      return stored ? { ...DEFAULT_CANDIDATE_DETAILS, ...JSON.parse(stored) } : DEFAULT_CANDIDATE_DETAILS;
    } catch {
      return DEFAULT_CANDIDATE_DETAILS;
    }
  });

  // Sync audio state, preload OSD images & check studio TTS capability
  useEffect(() => {
    void preloadOsdImages();
    const unsub = audioPlayer.subscribeStatus((status) => {
      setAudioStatus(status);
      setIsAudioPlaying(status.isPlaying);
      setCurrentPlayingAudioId(status.trackId);
    });
    audioPlayer.checkStudioTtsAvailability().then((available) => {
      setStudioTtsAvailable(available);
      if (available && !userChoseEngineRef.current) {
        setAudioEngineModeState('studio');
      }
    });
    return () => {
      unsub();
    };
  }, []);

  const setAudioEngineMode = (mode: AudioEngineMode) => {
    userChoseEngineRef.current = true;
    setAudioEngineModeState(mode);
  };

  useEffect(() => {
    try {
      localStorage.setItem('a1_exam_settings_v1', JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save settings', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('a1_exam_attempts_v1', JSON.stringify(attempts));
    } catch (e) {
      console.warn('Failed to save attempts', e);
    }
  }, [attempts]);

  useEffect(() => {
    try {
      localStorage.removeItem('a1_exam_sets_v1');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('a1_osd_exam_sets_v22', JSON.stringify(osdExamSets));
    } catch (e) {
      console.warn('Failed to save ÖSD A1 exam sets', e);
    }
    osdExamSets.forEach((s) => {
      void preloadExamSetImages(s);
    });
  }, [osdExamSets]);

  useEffect(() => {
    try {
      localStorage.setItem('a2_osd_exam_sets_v1', JSON.stringify(osdA2ExamSets));
    } catch (e) {
      console.warn('Failed to save ÖSD A2 exam sets', e);
    }
    osdA2ExamSets.forEach((s) => {
      void preloadExamSetImages(s);
    });
  }, [osdA2ExamSets]);

  useEffect(() => {
    try {
      localStorage.setItem('a1_candidate_details_v1', JSON.stringify(candidateDetails));
    } catch (e) {
      console.warn('Failed to save candidate details', e);
    }
  }, [candidateDetails]);

  const updateCandidateDetails = (updates: Partial<CandidateDetails>) => {
    setCandidateDetails((prev) => ({ ...prev, ...updates }));
  };

  // Timer Tick
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, secondsRemaining]);

  const updateSettings = (newSettings: Partial<AppExamSettings>) => {
    setSettings((prev) => {
      const merged = { ...prev, ...newSettings };
      if (typeof newSettings.ttsSpeed === 'number') {
        setAudioSpeedState(newSettings.ttsSpeed);
        audioPlayer.setSpeed(newSettings.ttsSpeed);
      }
      return merged;
    });
  };

  const toggleLanguage = () => {
    setSettings((prev) => ({
      ...prev,
      appLanguage: prev.appLanguage === 'en' ? 'de' : 'en',
    }));
  };

  const setLanguage = (lang: AppLanguage) => {
    setSettings((prev) => ({ ...prev, appLanguage: lang }));
  };

  const setAudioSpeed = (speed: number) => {
    setAudioSpeedState(speed);
    audioPlayer.setSpeed(speed);
    setSettings((prev) => ({ ...prev, ttsSpeed: speed }));
  };

  const playAudio = (id: string, text: string) => {
    void audioPlayer.playAudio(id, text, audioSpeed, audioEngineMode);
  };

  const stopAudio = () => {
    audioPlayer.stopAudio();
  };

  const pauseOrResumeAudio = () => {
    audioPlayer.togglePause();
  };

  const setAudioLoopA = () => {
    audioPlayer.setLoopPointA();
  };

  const setAudioLoopB = () => {
    audioPlayer.setLoopPointB();
  };

  const clearAudioLoop = () => {
    audioPlayer.clearLoop();
  };

  const seekForward = (seconds: number = 10) => {
    audioPlayer.seekBy(Math.abs(seconds));
  };

  const seekBackward = (seconds: number = 10) => {
    audioPlayer.seekBy(-Math.abs(seconds));
  };

  const seekToFraction = (fraction: number) => {
    audioPlayer.seekToFraction(fraction);
  };

  const skipAudioPause = () => {
    audioPlayer.skipCurrentPause();
  };

  const clearAudioError = () => {
    audioPlayer.clearError();
  };

  const navigateTo = (screen: AppScreen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectExam = (exam: ExamSet) => {
    setSelectedExam(exam);
    setAnswerKeySerial(exam.serialNumber);
    const mod: ExamModuleType = isA2ExamSet(exam) ? 'OSD_A2_SPRECHEN' : 'OSD_SPRECHEN';
    setSelectedModule(mod);
    setAnswerKeyModule(mod);
  };

  const selectModule = (mod: ExamModuleType) => {
    setSelectedModule(mod);
    setAnswerKeyModule(mod);
    const list = mod === 'OSD_A2_SPRECHEN' ? osdA2ExamSets : osdExamSets;
    const firstSet = list[0];
    if (firstSet) {
      setSelectedExam(firstSet);
      setAnswerKeySerial(firstSet.serialNumber);
    }
  };

  const updateSpeakingSubmission = (text: string) => {
    setSpeakingSubmission(text);
  };

  const pauseOrResumeTimer = () => {
    setIsTimerRunning((prev) => !prev);
  };

  const startExam = (exam: ExamSet, mod: ExamModuleType) => {
    setSelectedExam(exam);
    setSelectedModule(mod);
    setSpeakingSubmission('');
    setCurrentPartIndex(0);
    setLatestEvaluation(null);
    setSecondsRemaining(10 * 60);
    setIsTimerRunning(settings.strictExamTimer);
    navigateTo('EXAM_RUNNER');
  };

  const submitExam = async () => {
    setIsTimerRunning(false);
    setIsEvaluating(true);
    stopAudio();

    try {
      const teil =
        selectedExam.sprechenTeile[currentPartIndex] || selectedExam.sprechenTeile[0];
      const speechToGrade = speakingSubmission.trim() || teil.sampleDialogueOrSpeech;
      const evalResult = await geminiService.evaluateSprechen(
        teil.title,
        teil.instruction,
        speechToGrade
      );
      setLatestEvaluation(evalResult);
      const newAttempt: ExamAttempt = {
        id: `attempt_${Date.now()}`,
        serialNumber: selectedExam.serialNumber,
        examTitle: selectedExam.title,
        moduleName: selectedModule,
        score: evalResult.score,
        maxScore: evalResult.maxScore,
        percentage: evalResult.percentage,
        dateMillis: Date.now(),
      };
      setAttempts((prev) => [newAttempt, ...prev]);
    } catch (err) {
      console.error('Submission failed', err);
    } finally {
      setIsEvaluating(false);
      navigateTo('FEEDBACK_DETAIL');
    }
  };

  const startFormatReplication = async () => {
    if (!rawFormatInput.trim()) return;
    setIsReplicating(true);
    try {
      const result = await geminiService.replicateExamFormat(rawFormatInput);
      setReplicationOutput(result);
    } catch (e) {
      console.error('Replication failed', e);
    } finally {
      setIsReplicating(false);
    }
  };

  const resolveBatchSets = (scope: ExportScope, customSets?: ExamSet[]) => {
    if (customSets && customSets.length > 0) return customSets;
    if (scope === 'OSD_A2_SPRECHEN') return osdA2ExamSets;
    if (scope === 'OSD_SPRECHEN') return osdExamSets;
    return allExamSets;
  };

  const downloadPdf = async (
    exam: ExamSet,
    scope: ExportScope = 'FULL_BOOKLET',
    overrideIncludeAnswers?: boolean
  ) => {
    const res = await ExamExportManager.printOrSaveA4Pdf(
      exam,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadDirectPdf = async (
    exam: ExamSet,
    scope: ExportScope = 'FULL_BOOKLET',
    overrideIncludeAnswers?: boolean
  ) => {
    const res = await ExamExportManager.downloadDirectPdf(
      exam,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    setDownloadResult(res);
    return res;
  };

  const downloadSolutionPdf = async (exam: ExamSet, scope: ExportScope = 'FULL_BOOKLET') => {
    const res = await ExamExportManager.downloadSolutionPdf(exam, scope, settings);
    setDownloadResult(res);
    return res;
  };

  const downloadDocx = async (
    exam: ExamSet,
    scope: ExportScope = 'FULL_BOOKLET',
    overrideIncludeAnswers?: boolean
  ) => {
    const res = await ExamExportManager.downloadDocx(
      exam,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadHtml = async (
    exam: ExamSet,
    scope: ExportScope = 'FULL_BOOKLET',
    overrideIncludeAnswers?: boolean
  ) => {
    const res = await ExamExportManager.downloadHtml(
      exam,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchPdf = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.printOrSaveModuleBatchPdf(
      sets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    setDownloadResult(res);
    return res;
  };

  const downloadOmnibusPdf = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.downloadOmnibusPdf(
      sets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchDocx = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.downloadModuleBatchDocx(
      sets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchHtml = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.downloadModuleBatchHtml(
      sets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchZip = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    onProgress?: (status: string) => void
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.downloadModuleBatchZip(
      sets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails,
      onProgress
    );
    setDownloadResult(res);
    return res;
  };

  const downloadAudioTrack = (fileName: string, transcript: string) => {
    const res = audioPlayer.downloadAudioTrack(fileName, transcript);
    setDownloadResult(res);
    return res;
  };

  const dismissDownloadResult = () => {
    setDownloadResult(null);
  };

  // Exam Editor Handlers
  const updateExamSet = (updatedExam: ExamSet) => {
    const updater = (prev: ExamSet[]) =>
      prev.map((e) => (e.serialNumber === updatedExam.serialNumber ? updatedExam : e));
    if (isA2ExamSet(updatedExam)) {
      setOsdA2ExamSets(updater);
    } else {
      setOsdExamSets(updater);
    }
    setSelectedExam((prev) =>
      prev.serialNumber === updatedExam.serialNumber ? updatedExam : prev
    );
  };

  const addExamSet = (newExam: ExamSet, makeActive: boolean = true) => {
    void preloadExamSetImages(newExam);
    const adder = (prev: ExamSet[]) => {
      const exists = prev.some((e) => e.serialNumber === newExam.serialNumber);
      if (exists) {
        return prev.map((e) => (e.serialNumber === newExam.serialNumber ? newExam : e));
      }
      return [...prev, newExam];
    };
    const isA2 = isA2ExamSet(newExam);
    if (isA2) {
      setOsdA2ExamSets(adder);
    } else {
      setOsdExamSets(adder);
    }
    if (makeActive) {
      setSelectedExam(newExam);
      setAnswerKeySerial(newExam.serialNumber);
      const mod: ExamModuleType = isA2 ? 'OSD_A2_SPRECHEN' : 'OSD_SPRECHEN';
      setSelectedModule(mod);
      setAnswerKeyModule(mod);
    }
  };

  const deleteExamSet = (serialNumber: string) => {
    const targetIsA2 = osdA2ExamSets.some((e) => e.serialNumber === serialNumber);
    const setter = targetIsA2 ? setOsdA2ExamSets : setOsdExamSets;
    setter((prev) => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter((e) => e.serialNumber !== serialNumber);
      setSelectedExam((cur) =>
        cur.serialNumber === serialNumber ? filtered[0] || cur : cur
      );
      return filtered;
    });
  };

  const generateAiExamSet = async (
    themePrompt: string,
    visualMode: GeneratorVisualMode
  ): Promise<ExamSet> => {
    let nextNum = osdExamSets.length + 1;
    const existingSerials = new Set(osdExamSets.map((s) => s.serialNumber));
    let candidateSerial = `OSD-A1-SP-${String(nextNum).padStart(2, '0')}`;
    while (existingSerials.has(candidateSerial)) {
      nextNum += 1;
      candidateSerial = `OSD-A1-SP-${String(nextNum).padStart(2, '0')}`;
    }
    return geminiService.generateStructuredExamSet({
      themePrompt,
      visualMode,
      nextSetNumber: nextNum,
      serialNumber: candidateSerial,
    });
  };

  const resetExamSetToDefault = (serialNumber: string) => {
    const original =
      OSD_A2_EXAM_SETS.find((e) => e.serialNumber === serialNumber) ||
      ALL_EXAM_SETS.find((e) => e.serialNumber === serialNumber);
    if (original) {
      updateExamSet(JSON.parse(JSON.stringify(original)));
    }
  };

  const resetAllExamsToDefault = () => {
    setOsdExamSets(OSD_EXAM_SETS);
    setOsdA2ExamSets(OSD_A2_EXAM_SETS);
    setSelectedExam(selectedModule === 'OSD_A2_SPRECHEN' ? OSD_A2_EXAM_SETS[0] : OSD_EXAM_SETS[0]);
    localStorage.removeItem('a1_exam_sets_v1');
    localStorage.removeItem('a1_osd_exam_sets_v1');
    localStorage.removeItem('a1_osd_exam_sets_v2');
    localStorage.removeItem('a1_osd_exam_sets_v3');
    localStorage.removeItem('a1_osd_exam_sets_v4');
    localStorage.removeItem('a1_osd_exam_sets_v5');
    localStorage.removeItem('a1_osd_exam_sets_v6');
    localStorage.removeItem('a1_osd_exam_sets_v7');
    localStorage.removeItem('a1_osd_exam_sets_v8');
    localStorage.removeItem('a1_osd_exam_sets_v9');
    localStorage.removeItem('a1_osd_exam_sets_v10');
    localStorage.removeItem('a1_osd_exam_sets_v20');
    localStorage.removeItem('a1_osd_exam_sets_v21');
    localStorage.removeItem('a1_osd_exam_sets_v22');
    localStorage.removeItem('a2_osd_exam_sets_v1');
  };

  const createNewExamSet = (): ExamSet => {
    if (selectedModule === 'OSD_A2_SPRECHEN') {
      const newIdx = osdA2ExamSets.length + 1;
      const serial = `OSD-A2-CUSTOM-${newIdx < 10 ? '0' + newIdx : newIdx}`;
      const base = JSON.parse(JSON.stringify(OSD_A2_EXAM_SETS[0])) as ExamSet;
      base.serialNumber = serial;
      base.level = 'A2';
      base.title = `ÖSD A2 Satz ${newIdx}: Individuelles Thema`;
      base.theme = 'Neues Thema zur gezielten ÖSD A2 Sprechen-Vorbereitung';
      setOsdA2ExamSets((prev) => [...prev, base]);
      setSelectedExam(base);
      setAnswerKeySerial(base.serialNumber);
      return base;
    }
    const newIdx = osdExamSets.length + 1;
    const serial = `OSD-A1-CUSTOM-${newIdx < 10 ? '0' + newIdx : newIdx}`;
    const base = JSON.parse(JSON.stringify(OSD_EXAM_SETS[0])) as ExamSet;
    base.serialNumber = serial;
    base.title = `ÖSD A1 Satz ${newIdx}: Individuelles Thema`;
    base.theme = 'Neues Thema zur gezielten ÖSD A1 Sprechen-Vorbereitung';
    setOsdExamSets((prev) => [...prev, base]);
    setSelectedExam(base);
    setAnswerKeySerial(base.serialNumber);
    return base;
  };

  const value = useMemo(
    () => ({
      currentScreen,
      navigateTo,
      osdExamSets,
      osdA2ExamSets,
      allExamSets,
      selectedExam,
      selectExam,
      selectedModule,
      selectModule,
      updateExamSet,
      addExamSet,
      deleteExamSet,
      generateAiExamSet,
      resetExamSetToDefault,
      resetAllExamsToDefault,
      createNewExamSet,
      currentPartIndex,
      setCurrentPartIndex,
      speakingSubmission,
      updateSpeakingSubmission,
      secondsRemaining,
      isTimerRunning,
      pauseOrResumeTimer,
      startExam,
      submitExam,
      isEvaluating,
      latestEvaluation,
      isAudioPlaying,
      currentPlayingAudioId,
      audioSpeed,
      setAudioSpeed,
      audioEngineMode,
      setAudioEngineMode,
      studioTtsAvailable,
      audioStatus,
      playAudio,
      stopAudio,
      pauseOrResumeAudio,
      setAudioLoopA,
      setAudioLoopB,
      clearAudioLoop,
      seekForward,
      seekBackward,
      seekToFraction,
      skipAudioPause,
      clearAudioError,
      answerKeySelectedSerial,
      setAnswerKeySerial,
      answerKeySelectedModule,
      setAnswerKeyModule,
      settings,
      updateSettings,
      toggleLanguage,
      setLanguage,
      candidateDetails,
      updateCandidateDetails,
      attempts,
      rawFormatInput,
      setRawFormatInput,
      replicationOutput,
      isReplicating,
      startFormatReplication,
      downloadResult,
      dismissDownloadResult,
      downloadPdf,
      downloadDirectPdf,
      downloadSolutionPdf,
      downloadDocx,
      downloadHtml,
      downloadBatchPdf,
      downloadOmnibusPdf,
      downloadBatchDocx,
      downloadBatchHtml,
      downloadBatchZip,
      downloadAudioTrack,
    }),
    [
      currentScreen,
      osdExamSets,
      osdA2ExamSets,
      allExamSets,
      selectedExam,
      selectedModule,
      currentPartIndex,
      speakingSubmission,
      secondsRemaining,
      isTimerRunning,
      isEvaluating,
      latestEvaluation,
      isAudioPlaying,
      currentPlayingAudioId,
      audioSpeed,
      audioEngineMode,
      studioTtsAvailable,
      audioStatus,
      answerKeySelectedSerial,
      answerKeySelectedModule,
      settings,
      candidateDetails,
      attempts,
      rawFormatInput,
      replicationOutput,
      isReplicating,
      downloadResult,
    ]
  );

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
};

export const useExam = () => {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
};
