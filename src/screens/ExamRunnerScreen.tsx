import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  CheckCircle,
  Eye,
  FileText,
  Loader2,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Send,
  Square,
  Volume2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { SPRECHEN_TIMING } from '../data/sprechenSpec';
import { ExportScope } from '../types/exam';

export const ExamRunnerScreen: React.FC = () => {
  const {
    selectedExam,
    selectedModule,
    currentPartIndex,
    setCurrentPartIndex,
    speakingSubmission,
    updateSpeakingSubmission,
    secondsRemaining,
    isTimerRunning,
    pauseOrResumeTimer,
    submitExam,
    isEvaluating,
    navigateTo,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    downloadPdf,
    downloadDocx,
    settings,
  } = useExam();
  const lang = settings.appLanguage;
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadModalScope, setDownloadModalScope] = useState<ExportScope>(selectedModule);
  const [downloadModalTab, setDownloadModalTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [examZoom, setExamZoom] = useState<number>(1.0);

  // Time format MM:SS
  const timerFormatted = useMemo(() => {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsRemaining]);

  const isLowTime = secondsRemaining < 3 * 60;
  const partCount = selectedExam.sprechenTeile.length;

  const handleOpenDownload = (
    scope: ExportScope = selectedModule,
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDownloadModalScope(scope);
    setDownloadModalTab(tab);
    setShowDownloadModal(true);
  };

  const moduleTitleLabel =
    selectedModule === 'OSD_SPRECHEN' ? 'ÖSD SPRECHEN EXAMS' : 'Modul Sprechen';

  const teil =
    selectedExam.sprechenTeile[currentPartIndex] || selectedExam.sprechenTeile[0];

  const trackId = teil
    ? `sprechen_${selectedExam.serialNumber}_t${teil.teilNumber}`
    : 'sprechen_track';
  const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;

  return (
    <div className="min-h-screen bg-slate-100 pb-28 dark:bg-slate-950 dark:text-slate-100">
      {/* German flag 3-stripe bar */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/3 bg-black" />
        <div className="w-1/3 bg-red-600" />
        <div className="w-1/3 bg-amber-500" />
      </div>

      {/* Runner Top Bar */}
      <header className="sticky top-0 z-40 border-b border-blue-950 bg-blue-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowExitModal(true)}
              className="rounded-lg p-1.5 text-blue-200 hover:bg-blue-800 hover:text-white"
              title={lang === 'en' ? 'Exit Exam' : 'Prüfung beenden'}
            >
              <X className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-slate-950 uppercase tracking-widest shadow-xs">
                  A1 ZERTIFIKAT PRÜFUNG
                </span>
                <span className="font-mono text-xs font-bold text-amber-400">
                  {selectedExam.serialNumber}
                </span>
                <span className="rounded bg-blue-950/80 px-1.5 py-0.5 text-[11px] font-semibold">
                  {selectedModule === 'OSD_SPRECHEN' ? 'ÖSD SPRECHEN' : 'SPRECHEN'}
                </span>
              </div>
              <h2 className="line-clamp-1 text-xs font-medium text-blue-200 sm:text-sm">
                {selectedExam.title}
              </h2>
            </div>
          </div>

          {/* Controls: Zoom + Quick Downloads + Live Preview + Timer + Submit */}
          <div className="flex items-center gap-2">
            {/* Zoom In / Out / Reset */}
            <div className="flex items-center gap-0.5 rounded-lg border border-blue-700/80 bg-blue-950/90 px-1.5 py-0.5 text-xs">
              <button
                type="button"
                onClick={() => setExamZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
                disabled={examZoom <= 0.75}
                className="rounded p-1 text-blue-200 hover:bg-blue-800 hover:text-white disabled:opacity-40 transition"
                title={lang === 'en' ? 'Zoom out' : 'Verkleinern'}
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[42px] text-center font-mono text-[11px] font-bold text-amber-300 tabular-nums">
                {Math.round(examZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setExamZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
                disabled={examZoom >= 1.5}
                className="rounded p-1 text-blue-200 hover:bg-blue-800 hover:text-white disabled:opacity-40 transition"
                title={lang === 'en' ? 'Zoom in' : 'Vergrößern'}
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              {examZoom !== 1.0 && (
                <button
                  type="button"
                  onClick={() => setExamZoom(1.0)}
                  className="ml-0.5 border-l border-blue-800 pl-1.5 pr-1 py-0.5 text-[10px] font-bold text-slate-300 hover:text-white whitespace-nowrap flex items-center gap-0.5"
                  title={lang === 'en' ? 'Reset zoom (100%)' : 'Zoom zurücksetzen (100%)'}
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              )}
            </div>

            <button
              onClick={() => handleOpenDownload(selectedModule, 'PREVIEW')}
              className="hidden sm:flex items-center gap-1 rounded-lg border border-purple-400/60 bg-purple-950/40 px-2.5 py-1 text-xs font-bold text-purple-200 hover:bg-purple-900/60 transition whitespace-nowrap"
              title="Amtliche A4 Prüfungsvorschau öffnen"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>A4 Vorschau</span>
            </button>
            <button
              onClick={() => {
                downloadPdf(selectedExam, selectedModule);
                handleOpenDownload(selectedModule, 'OPTIONS');
              }}
              className="hidden sm:flex items-center gap-1 rounded-lg border border-red-400/60 bg-red-950/40 px-2.5 py-1 text-xs font-bold text-red-200 hover:bg-red-900/60 transition whitespace-nowrap"
              title="A4 PDF herunterladen"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
            <button
              onClick={() => {
                downloadDocx(selectedExam, selectedModule);
                handleOpenDownload(selectedModule, 'OPTIONS');
              }}
              className="hidden sm:flex items-center gap-1 rounded-lg border border-blue-400/60 bg-blue-950/40 px-2.5 py-1 text-xs font-bold text-blue-200 hover:bg-blue-900/60 transition whitespace-nowrap"
              title="Word DOCX herunterladen"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>DOCX</span>
            </button>

            {/* Timer countdown badge */}
            <button
              onClick={pauseOrResumeTimer}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-mono font-bold tabular-nums transition ${
                isLowTime
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-slate-950 text-amber-400'
              }`}
              title="Pause/Resume Timer"
            >
              {isTimerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{timerFormatted}</span>
            </button>

            {/* Submit Exam Button */}
            <button
              onClick={() => setShowSubmitModal(true)}
              className="flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-400 whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{AppStrings.submitExamBtn(lang)}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Parts Tabs */}
        <div className="flex border-t border-blue-950/60 bg-blue-950 px-4 overflow-x-auto sm:px-6">
          {Array.from({ length: partCount }, (_, i) => {
            const isSelected = currentPartIndex === i;
            const label = lang === 'en' ? `Part ${i + 1}` : `Teil ${i + 1}`;
            return (
              <button
                key={i}
                onClick={() => setCurrentPartIndex(i)}
                className={`whitespace-nowrap px-4 py-2 text-xs font-semibold border-b-2 transition ${
                  isSelected
                    ? 'border-amber-400 text-amber-300 bg-blue-900/40'
                    : 'border-transparent text-blue-200 hover:text-white hover:bg-blue-900/20'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Runner Content Area with Official ÖSD / Goethe Exam Paper Styling + Zoom */}
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        <div
          style={{ zoom: examZoom }}
          className="transition-[zoom] duration-150 ease-out"
        >
          {/* Official Institutional Exam Paper Masthead */}
          <div className="relative mb-5 overflow-hidden rounded-xl border-[1.5px] border-slate-900 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            {/* 4 Corner Optical Registration Marks */}
            <span aria-hidden="true" className="absolute top-2 left-2 h-2 w-2 bg-slate-900 dark:bg-slate-400" />
            <span aria-hidden="true" className="absolute top-2 right-2 h-2 w-2 bg-slate-900 dark:bg-slate-400" />
            <span aria-hidden="true" className="absolute bottom-2 left-2 h-2 w-2 bg-slate-900 dark:bg-slate-400" />
            <span aria-hidden="true" className="absolute bottom-2 right-2 h-2 w-2 bg-slate-900 dark:bg-slate-400" />

            {/* 3-Column ÖSD / Goethe Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-slate-900 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-950">
              <div>
                <div className="text-xl font-black leading-none tracking-tight text-[#0B4F8A] dark:text-sky-400">
                  ösd
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                  {SPRECHEN_TIMING.osdCode}
                </div>
              </div>
              <div className="bg-slate-900 px-4 py-1.5 text-center text-xs font-bold tracking-wide text-white dark:bg-blue-950">
                Goethe-Zertifikat A1 / ÖSD A1 &middot; {moduleTitleLabel}
              </div>
              <div className="text-right">
                <div className="text-xs font-black tracking-wide text-slate-900 dark:text-white">
                  GOETHE-INSTITUT
                </div>
                <div className="text-[10px] font-bold tracking-wider text-teal-600 dark:text-teal-400">
                  ZERTIFIZIERT &middot; CEFR A1
                </div>
              </div>
            </div>

            {/* Deep Navy Title Strip */}
            <div className="bg-slate-900 px-5 py-3 text-white dark:bg-slate-950/90">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                    {selectedExam.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-bold text-amber-400">
                    <span className="font-mono">{selectedExam.serialNumber}</span> &middot;{' '}
                    {selectedExam.theme}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenDownload(selectedModule, 'PREVIEW')}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-amber-300 hover:bg-slate-700 transition whitespace-nowrap"
                >
                  {lang === 'en' ? 'Open A4 Sheet →' : 'A4 Bogen öffnen →'}
                </button>
              </div>
            </div>

            {/* 3-Column Timing & Assessment Strip */}
            <div className="grid grid-cols-3 divide-x divide-slate-300 border-t border-slate-300 bg-slate-50 text-left dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="px-4 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Duration' : 'Prüfungsdauer'}
                </span>
                <span className="mt-0.5 block text-xs font-bold text-slate-900 tabular-nums dark:text-white">
                  {SPRECHEN_TIMING.examDurationLabel}
                </span>
              </div>
              <div className="px-4 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Structure' : 'Aufbau'}
                </span>
                <span className="mt-0.5 block text-xs font-bold text-slate-900 tabular-nums dark:text-white">
                  {selectedExam.sprechenTeile.length} Teile (A1)
                </span>
              </div>
              <div className="px-4 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Scoring' : 'Bewertung'}
                </span>
                <span className="mt-0.5 block text-xs font-bold text-slate-900 tabular-nums dark:text-white">
                  {SPRECHEN_TIMING.totalPoints} Punkte (ab {SPRECHEN_TIMING.passingPoints} P.)
                </span>
              </div>
            </div>
          </div>

          {/* Module SPRECHEN & ÖSD SPRECHEN */}
          {teil && (
            <div className="space-y-5">
              <div className="overflow-hidden rounded-xl border-[1.5px] border-slate-900 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-2.5 text-white dark:bg-slate-950">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-amber-500 px-2 py-0.5 font-mono text-[11px] font-black text-slate-950">
                      TEIL {teil.teilNumber}
                    </span>
                    <h3 className="text-sm font-bold sm:text-base">{teil.title}</h3>
                  </div>
                  <span className="text-xs text-slate-300 tabular-nums">
                    {teil.teilNumber === 1
                      ? 'ca. 4 Min. · max. 30 P.'
                      : teil.teilNumber === 2
                      ? 'ca. 5 Min. · max. 35 P.'
                      : 'ca. 6 Min. · max. 35 P.'}
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs italic text-slate-600 dark:text-slate-400">
                    {teil.instruction}
                  </p>
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="whitespace-pre-line text-xs leading-relaxed text-slate-900 dark:text-slate-200 font-semibold">
                      {teil.promptContent}
                    </p>
                    {teil.bulletPoints.length > 0 && (
                      <ul className="mt-3 space-y-2 text-xs text-slate-800 dark:text-slate-200">
                        {teil.bulletPoints.map((bp, i) => (
                          <li key={i} className="flex items-start gap-2.5 font-medium">
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white dark:bg-blue-700">
                              {i + 1}
                            </span>
                            <span className="pt-0.5">{bp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {teil.usefulPhrases.length > 0 && (
                    <div className="mt-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        {AppStrings.usefulPhrasesLabel(lang)}:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {teil.usefulPhrases.map((phrase, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-blue-200 bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-blue-950 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200"
                          >
                            {phrase}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                <div>
                  <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300">
                    {AppStrings.officialModelAnswerLabel(lang)}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Listen to the sample A1 dialogue or insert it below for practice.'
                      : 'Hören Sie sich den A1-Musterdialog an oder fügen Sie ihn zum Üben unten ein.'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (isPlayingThis) {
                      stopAudio();
                    } else {
                      playAudio(trackId, teil.sampleDialogueOrSpeech);
                    }
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white shadow-xs whitespace-nowrap transition ${
                    isPlayingThis
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-blue-800 hover:bg-blue-900'
                  }`}
                >
                  {isPlayingThis ? (
                    <>
                      <Square className="h-4 w-4 fill-current" />
                      <span>{lang === 'en' ? 'Stop' : 'Stopp'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>{lang === 'en' ? 'Listen' : 'Anhören'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {AppStrings.speakingTranscriptLabel(lang)}
                </label>
                <textarea
                  value={speakingSubmission}
                  onChange={(e) => updateSpeakingSubmission(e.target.value)}
                  placeholder={AppStrings.speakingTranscriptHint(lang)}
                  rows={12}
                  className="mt-2.5 min-h-[240px] w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-7 text-slate-900 shadow-inner focus:border-blue-500 focus:bg-white focus:outline-hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={() => updateSpeakingSubmission(teil.sampleDialogueOrSpeech)}
                    className="text-xs text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {lang === 'en' ? 'Insert Model Dialogue' : 'Musterdialog einfügen'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Loading Overlay during Gemini grading */}
      {isEvaluating && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 p-6 text-center text-white backdrop-blur-xs">
          <Loader2 className="h-10 w-10 animate-spin text-amber-400" />
          <h3 className="mt-4 text-lg font-bold">{AppStrings.evaluatingMsg(lang)}</h3>
          <p className="mt-1 max-w-sm text-xs text-slate-300">
            {lang === 'en'
              ? 'Applying official Goethe / ÖSD A1 assessment criteria...'
              : 'Anwendung der offiziellen Goethe / ÖSD A1 Bewertungskriterien...'}
          </p>
        </div>
      )}

      {/* Exit Confirmation Dialog */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                <AlertCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">
                {lang === 'en' ? 'Exit Exam?' : 'Prüfung beenden?'}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'en'
                ? 'Are you sure you want to return to the exam dashboard?'
                : 'Möchten Sie wirklich zur Prüfungsübersicht zurückkehren?'}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setShowExitModal(false)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {lang === 'en' ? 'Continue Exam' : 'Weiterarbeiten'}
              </button>
              <button
                onClick={() => {
                  setShowExitModal(false);
                  navigateTo('DASHBOARD');
                }}
                className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-red-700"
              >
                <span>{lang === 'en' ? 'Exit to Dashboard' : 'Beenden & zur Übersicht'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Dialog */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                <AlertCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">{AppStrings.submitDialogTitle(lang)}</h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {AppStrings.submitDialogBody(lang)}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {AppStrings.cancel(lang)}
              </button>
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  void submitExam();
                }}
                className="flex items-center gap-1.5 rounded-lg bg-blue-800 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-blue-900"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{AppStrings.confirmSubmitBtn(lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Download Dialog Modal */}
      {showDownloadModal && (
        <DownloadExamDialog
          examSet={selectedExam}
          initialScope={downloadModalScope}
          initialTab={downloadModalTab}
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
        />
      )}
    </div>
  );
};
