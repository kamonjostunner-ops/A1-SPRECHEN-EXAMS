import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_EXAM_SETS, EXAM_SETS, OSD_EXAM_SETS } from '../data/examSets';
import { AudioEngineMode, AudioPlayerState, audioPlayer } from '../services/audioPlayer';
import { ExamExportManager } from '../services/exportManager';
import { geminiService } from '../services/geminiService';
import {
  AppExamSettings,
  AppLanguage,
  DownloadResult,
  EvaluationResult,
  ExamAttempt,
  ExamModuleType,
  ExamSet,
  ExportScope,
} from '../types/exam';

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
  includeAnswerKeyInExport: false,
  strictExamTimer: true,
  ttsSpeed: 1.0,
};

interface ExamContextType {
  currentScreen: AppScreen;
  navigateTo: (screen: AppScreen) => void;
  examSets: ExamSet[];
  osdExamSets: ExamSet[];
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
  downloadPdf: (exam: ExamSet, scope?: ExportScope) => DownloadResult;
  downloadDirectPdf: (
    exam: ExamSet,
    scope?: ExportScope,
    overrideIncludeAnswers?: boolean
  ) => DownloadResult;
  downloadSolutionPdf: (exam: ExamSet, scope?: ExportScope) => DownloadResult;
  downloadDocx: (exam: ExamSet, scope?: ExportScope) => DownloadResult;
  downloadHtml: (exam: ExamSet, scope?: ExportScope) => DownloadResult;
  downloadBatchPdf: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => DownloadResult;
  downloadOmnibusPdf: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => DownloadResult;
  downloadBatchDocx: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => DownloadResult;
  downloadBatchHtml: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => DownloadResult;
  downloadBatchZip: (
    scope?: ExportScope,
    customSets?: ExamSet[],
    overrideIncludeAnswers?: boolean
  ) => Promise<DownloadResult>;
  downloadAudioTrack: (fileName: string, transcript: string) => DownloadResult;

  // Exam Editor
  updateExamSet: (updated: ExamSet) => void;
  resetExamSetToDefault: (serialNumber: string) => void;
  resetAllExamsToDefault: () => void;
  createNewExamSet: (board?: 'GOETHE' | 'OSD') => ExamSet;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

function loadStoredSets(storageKey: string, defaults: ExamSet[]): ExamSet[] {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const defaultBySerial = new Map(defaults.map((d) => [d.serialNumber, d]));
        return parsed.map((s: any) => {
          const def = defaultBySerial.get(s.serialNumber);
          return {
            serialNumber: s.serialNumber || def?.serialNumber || 'A1-SET',
            title: s.title || def?.title || '',
            subtitle: s.subtitle || def?.subtitle || '',
            examBoard: s.examBoard || def?.examBoard || 'Goethe-Institut / ÖSD A1',
            theme: s.theme || def?.theme || '',
            sprechenTeile:
              Array.isArray(s.sprechenTeile) && s.sprechenTeile.length > 0
                ? s.sprechenTeile
                : def?.sprechenTeile || [],
          };
        });
      }
    }
  } catch (e) {
    console.warn(`Failed to parse stored exam sets for ${storageKey}`, e);
  }
  return defaults;
}

export const ExamProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('DASHBOARD');
  const [examSets, setExamSets] = useState<ExamSet[]>(() =>
    loadStoredSets('a1_exam_sets_v1', EXAM_SETS)
  );
  const [osdExamSets, setOsdExamSets] = useState<ExamSet[]>(() =>
    loadStoredSets('a1_osd_exam_sets_v1', OSD_EXAM_SETS)
  );

  const allExamSets = useMemo(
    () => [...examSets, ...osdExamSets],
    [examSets, osdExamSets]
  );

  const [selectedExam, setSelectedExam] = useState<ExamSet>(
    () => examSets[0] || EXAM_SETS[0]
  );
  const [selectedModule, setSelectedModule] = useState<ExamModuleType>('SPRECHEN');

  // Exam Runner State
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [speakingSubmission, setSpeakingSubmission] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(15 * 60);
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
    () => examSets[0]?.serialNumber || 'DE-A1-SP-01'
  );
  const [answerKeySelectedModule, setAnswerKeyModule] = useState<ExamModuleType>('SPRECHEN');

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
        audioPlayer.setSpeed(parsed.ttsSpeed || 1.0);
        return parsed;
      }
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
            (a: any) => a.moduleName === 'SPRECHEN' || a.moduleName === 'OSD_SPRECHEN'
          )
        : [];
    } catch {
      return [];
    }
  });

  // Sync audio state & check studio TTS capability
  useEffect(() => {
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
      localStorage.setItem('a1_exam_sets_v1', JSON.stringify(examSets));
    } catch (e) {
      console.warn('Failed to save exam sets', e);
    }
  }, [examSets]);

  useEffect(() => {
    try {
      localStorage.setItem('a1_osd_exam_sets_v1', JSON.stringify(osdExamSets));
    } catch (e) {
      console.warn('Failed to save ÖSD exam sets', e);
    }
  }, [osdExamSets]);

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
  };

  const selectModule = (mod: ExamModuleType) => {
    setSelectedModule(mod);
    setAnswerKeyModule(mod);
    if (mod === 'OSD_SPRECHEN') {
      const firstOsd = osdExamSets[0];
      if (firstOsd) {
        setSelectedExam(firstOsd);
        setAnswerKeySerial(firstOsd.serialNumber);
      }
    } else {
      const firstGoe = examSets[0];
      if (firstGoe) {
        setSelectedExam(firstGoe);
        setAnswerKeySerial(firstGoe.serialNumber);
      }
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
    setSecondsRemaining(15 * 60);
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
    if (scope === 'OSD_SPRECHEN') return osdExamSets;
    if (scope === 'SPRECHEN') return examSets;
    return selectedModule === 'OSD_SPRECHEN' ? osdExamSets : examSets;
  };

  const downloadPdf = (exam: ExamSet, scope: ExportScope = 'FULL_BOOKLET') => {
    const res = ExamExportManager.printOrSaveA4Pdf(exam, scope, settings);
    setDownloadResult(res);
    return res;
  };

  const downloadDirectPdf = (
    exam: ExamSet,
    scope: ExportScope = 'FULL_BOOKLET',
    overrideIncludeAnswers?: boolean
  ) => {
    const res = ExamExportManager.downloadDirectPdf(
      exam,
      scope,
      settings,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadSolutionPdf = (exam: ExamSet, scope: ExportScope = 'FULL_BOOKLET') => {
    const res = ExamExportManager.downloadSolutionPdf(exam, scope, settings);
    setDownloadResult(res);
    return res;
  };

  const downloadDocx = (exam: ExamSet, scope: ExportScope = 'FULL_BOOKLET') => {
    const res = ExamExportManager.downloadDocx(exam, scope, settings);
    setDownloadResult(res);
    return res;
  };

  const downloadHtml = (exam: ExamSet, scope: ExportScope = 'FULL_BOOKLET') => {
    const res = ExamExportManager.downloadHtml(exam, scope, settings);
    setDownloadResult(res);
    return res;
  };

  const downloadBatchPdf = (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = false
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = ExamExportManager.printOrSaveModuleBatchPdf(
      sets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadOmnibusPdf = (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = false
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = ExamExportManager.downloadOmnibusPdf(
      sets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchDocx = (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = false
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = ExamExportManager.downloadModuleBatchDocx(
      sets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchHtml = (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = false
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = ExamExportManager.downloadModuleBatchHtml(
      sets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    setDownloadResult(res);
    return res;
  };

  const downloadBatchZip = async (
    scope: ExportScope = selectedModule,
    customSets?: ExamSet[],
    overrideIncludeAnswers: boolean = false
  ) => {
    const sets = resolveBatchSets(scope, customSets);
    const res = await ExamExportManager.downloadModuleBatchZip(
      sets,
      scope,
      settings,
      overrideIncludeAnswers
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
    setExamSets((prev) =>
      prev.map((e) => (e.serialNumber === updatedExam.serialNumber ? updatedExam : e))
    );
    setOsdExamSets((prev) =>
      prev.map((e) => (e.serialNumber === updatedExam.serialNumber ? updatedExam : e))
    );
    setSelectedExam((prev) =>
      prev.serialNumber === updatedExam.serialNumber ? updatedExam : prev
    );
  };

  const resetExamSetToDefault = (serialNumber: string) => {
    const original = ALL_EXAM_SETS.find((e) => e.serialNumber === serialNumber);
    if (original) {
      updateExamSet(JSON.parse(JSON.stringify(original)));
    }
  };

  const resetAllExamsToDefault = () => {
    setExamSets(EXAM_SETS);
    setOsdExamSets(OSD_EXAM_SETS);
    setSelectedExam(selectedModule === 'OSD_SPRECHEN' ? OSD_EXAM_SETS[0] : EXAM_SETS[0]);
    localStorage.removeItem('a1_exam_sets_v1');
    localStorage.removeItem('a1_osd_exam_sets_v1');
  };

  const createNewExamSet = (board?: 'GOETHE' | 'OSD'): ExamSet => {
    const isOsd = board ? board === 'OSD' : selectedModule === 'OSD_SPRECHEN';
    if (isOsd) {
      const newIdx = osdExamSets.length + 1;
      const serial = `OSD-A1-CUSTOM-${newIdx < 10 ? '0' + newIdx : newIdx}`;
      const base = JSON.parse(JSON.stringify(OSD_EXAM_SETS[0])) as ExamSet;
      base.serialNumber = serial;
      base.title = `ÖSD A1 Satz ${newIdx}: Individuelles Thema`;
      base.theme = 'Neues Thema zur gezielten ÖSD A1 Sprechen-Vorbereitung';
      setOsdExamSets((prev) => [...prev, base]);
      setSelectedExam(base);
      return base;
    }

    const newIdx = examSets.length + 1;
    const serial = `DE-A1-CUSTOM-${newIdx < 10 ? '0' + newIdx : newIdx}`;
    const base = JSON.parse(JSON.stringify(EXAM_SETS[0])) as ExamSet;
    base.serialNumber = serial;
    base.title = `Prüfungssatz ${newIdx}: Individuelles Thema`;
    base.theme = 'Neues Thema zur gezielten A1 Vorbereitung';
    setExamSets((prev) => [...prev, base]);
    setSelectedExam(base);
    return base;
  };

  const value = useMemo(
    () => ({
      currentScreen,
      navigateTo,
      examSets,
      osdExamSets,
      allExamSets,
      selectedExam,
      selectExam,
      selectedModule,
      selectModule,
      updateExamSet,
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
      examSets,
      osdExamSets,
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
