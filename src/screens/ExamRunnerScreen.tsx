import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  Loader2,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Send,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import {
  OsdAnswerSectionCard,
  OsdQuestionPaperHeader,
  OsdQuestionTaskBody,
} from '../components/OsdExamPaperView';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { getSprechenSpec } from '../data/sprechenSpec';
import { ExportScope, isA2ExamSet } from '../types/exam';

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
    candidateDetails,
    updateCandidateDetails,
  } = useExam();
  const lang = settings.appLanguage;
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadModalScope, setDownloadModalScope] = useState<ExportScope>(selectedModule);
  const [downloadModalTab, setDownloadModalTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [examZoom, setExamZoom] = useState<number>(1.0);
  const [selectedBildNum, setSelectedBildNum] = useState<number>(1);
  const [showEnglishHelper, setShowEnglishHelper] = useState<boolean>(false);
  const [showAnswerEn, setShowAnswerEn] = useState<boolean>(false);
  const [activeSheetMode, setActiveSheetMode] = useState<'QUESTIONS' | 'ANSWERS'>('QUESTIONS');
  const [showCandidatePanel, setShowCandidatePanel] = useState<boolean>(true);

  // Time format MM:SS
  const timerFormatted = useMemo(() => {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsRemaining]);

  const isLowTime = secondsRemaining < 3 * 60;
  const partCount = selectedExam.sprechenTeile.length;
  const isA2 = isA2ExamSet(selectedExam) || selectedModule === 'OSD_A2_SPRECHEN';
  const spec = getSprechenSpec(isA2);

  const handleOpenDownload = (
    scope: ExportScope = selectedModule,
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDownloadModalScope(scope);
    setDownloadModalTab(tab);
    setShowDownloadModal(true);
  };

  const teil =
    selectedExam.sprechenTeile[currentPartIndex] || selectedExam.sprechenTeile[0];

  const trackId = teil
    ? `sprechen_${selectedExam.serialNumber}_t${teil.teilNumber}`
    : 'sprechen_track';
  const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;

  const fullCandidateName = [candidateDetails.firstName, candidateDetails.lastName]
    .filter(Boolean)
    .join(' ');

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
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-black text-slate-950 uppercase tracking-widest shadow-xs ${
                    isA2 ? 'bg-cyan-400' : 'bg-amber-500'
                  }`}
                >
                  {isA2 ? 'A2 ZERTIFIKAT PRÜFUNG' : 'A1 ZERTIFIKAT PRÜFUNG'}
                </span>
                <span className="font-mono text-xs font-bold text-amber-400">
                  {selectedExam.serialNumber}
                </span>
                <span className="rounded bg-blue-950/80 px-1.5 py-0.5 text-[11px] font-semibold">
                  ÖSD SPRECHEN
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
            const label = lang === 'en' ? `Aufgabe ${i + 1}` : `Aufgabe ${i + 1}`;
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

      {/* Main Runner Content Area */}
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        <div
          style={{ zoom: examZoom }}
          className="transition-[zoom] duration-150 ease-out space-y-5"
        >
          {/* Candidate Details Box (Teilnehmerdaten) Above Exam Paper */}
          <section className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setShowCandidatePanel((v) => !v)}
              className="flex w-full items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800/70"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-blue-800">
                  {isA2 ? 'ösd A2' : 'ösd A1'}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {lang === 'en'
                    ? 'Candidate Details (Teilnehmerdaten)'
                    : 'Teilnehmerdaten (auf Prüfungsbogen übertragen)'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Name: {fullCandidateName || '____________________'}
                </span>
                {showCandidatePanel ? (
                  <ChevronUp className="h-4 w-4 text-slate-500" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                )}
              </div>
            </button>

            {showCandidatePanel && (
              <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Last Name (Familienname)' : 'Familienname / Nachname'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.lastName}
                    onChange={(e) => updateCandidateDetails({ lastName: e.target.value })}
                    placeholder="z. B. Müller"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'First Name (Vorname)' : 'Vorname(n)'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.firstName}
                    onChange={(e) => updateCandidateDetails({ firstName: e.target.value })}
                    placeholder="z. B. Maria"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Candidate ID (Teilnehmernummer)' : 'Teilnehmernummer (ID)'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.candidateId}
                    onChange={(e) => updateCandidateDetails({ candidateId: e.target.value })}
                    placeholder="z. B. 16360-001"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Date of Birth (Geburtsdatum)' : 'Geburtsdatum (TT.MM.JJJJ)'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.birthDate}
                    onChange={(e) => updateCandidateDetails({ birthDate: e.target.value })}
                    placeholder="TT.MM.JJJJ"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Exam Center (Prüfungszentrum)' : 'Prüfungszentrum'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.examCenter}
                    onChange={(e) => updateCandidateDetails({ examCenter: e.target.value })}
                    placeholder="z. B. ÖSD Prüfungszentrum"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Exam Date (Prüfungsdatum)' : 'Prüfungsdatum'}
                  </label>
                  <input
                    type="text"
                    value={candidateDetails.examDate}
                    onChange={(e) => updateCandidateDetails({ examDate: e.target.value })}
                    placeholder="TT.MM.JJJJ"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Strict Separation Bar: Questions vs Answers */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white p-2 shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSheetMode('QUESTIONS')}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeSheetMode === 'QUESTIONS'
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en'
                    ? 'Question Sheet (Exam Only)'
                    : 'Aufgabenbogen (Nur Fragen)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSheetMode('ANSWERS')}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeSheetMode === 'ANSWERS'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en'
                    ? 'Answers & Rubric (Separate)'
                    : 'Antworten & Bewertung (Getrennt)'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleOpenDownload(selectedModule, 'PREVIEW')}
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {lang === 'en' ? 'Open A4 Sheet →' : 'A4 Bogen öffnen →'}
            </button>
          </div>

          {/* =============================================================== */}
          {/* MODE 1: PURE PDF-AUTHENTIC QUESTION PAPER (ZERO ANSWERS SHOWN)  */}
          {/* =============================================================== */}
          {teil && activeSheetMode === 'QUESTIONS' && (
            <div className="space-y-5">
              {/* Crisp White ÖSD Paper Sheet matching PDF Pages 1, 11, 26–28 */}
              <article className="rounded-xl border border-slate-300 bg-white p-6 sm:p-8 shadow-md dark:border-slate-700 dark:bg-slate-900">
                <OsdQuestionPaperHeader
                  rightTopLabel={
                    isA2
                      ? teil.teilNumber === 1
                        ? 'ca. 10 Min. • Aufgabe 1: 10 Punkte (insg. 20 P.)'
                        : 'ca. 10 Min. • Aufgabe 2: 10 Punkte'
                      : teil.teilNumber === 1
                      ? 'insgesamt ca. 10 Minuten, max. 25 Punkte'
                      : 'insgesamt ca. 10 Minuten'
                  }
                />

                <OsdQuestionTaskBody
                  teil={teil}
                  lang={lang}
                  isA2={isA2}
                  showEnglish={showEnglishHelper}
                  onToggleEnglish={() => setShowEnglishHelper((v) => !v)}
                  selectedBildNum={!isA2 && teil.teilNumber === 2 ? selectedBildNum : undefined}
                  onSelectBild={!isA2 && teil.teilNumber === 2 ? setSelectedBildNum : undefined}
                />

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>
                    {spec.timing.osdCode} &middot; {selectedExam.serialNumber}
                  </span>
                  <span>
                    {lang === 'en'
                      ? `Task ${teil.teilNumber} of ${partCount}`
                      : `Aufgabe ${teil.teilNumber} von ${partCount}`}
                  </span>
                </div>
              </article>

              {/* Candidate's Own Practice / Transcript Input (No Model Answers Mixed In) */}
              <div className="rounded-xl border border-slate-300 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    {AppStrings.speakingTranscriptLabel(lang)}
                  </label>
                  <button
                    type="button"
                    onClick={() => setActiveSheetMode('ANSWERS')}
                    className="text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {lang === 'en'
                      ? 'View Answers Separately →'
                      : 'Antworten getrennt öffnen →'}
                  </button>
                </div>
                <textarea
                  value={speakingSubmission}
                  onChange={(e) => updateSpeakingSubmission(e.target.value)}
                  placeholder={AppStrings.speakingTranscriptHint(lang)}
                  rows={8}
                  className="mt-2.5 min-h-[190px] w-full rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-7 text-slate-900 shadow-inner focus:border-blue-500 focus:bg-white focus:outline-hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* MODE 2: SEPARATE ANSWERS, MODEL DIALOGUES & ASSESSMENT RUBRIC   */}
          {/* =============================================================== */}
          {teil && activeSheetMode === 'ANSWERS' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <div>
                  <span className="font-extrabold text-emerald-900 dark:text-emerald-300">
                    {lang === 'en'
                      ? 'Separate Answer & Solution Section'
                      : 'Getrennter Lösungs- & Bewertungsbereich'}
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Kept strictly separate from the candidate question sheet.'
                      : 'Streng getrennt vom Aufgabenbogen für Kandidatinnen und Kandidaten.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateSpeakingSubmission(teil.sampleDialogueOrSpeech);
                    setActiveSheetMode('QUESTIONS');
                  }}
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                >
                  {lang === 'en'
                    ? 'Copy Sample into Practice Notes'
                    : 'Musterdialog in Übungsnotizen übernehmen'}
                </button>
              </div>

              <OsdAnswerSectionCard
                teil={teil}
                lang={lang}
                isA2={isA2}
                showEnglish={showAnswerEn}
                onToggleEnglish={() => setShowAnswerEn((v) => !v)}
                isPlaying={isPlayingThis}
                onToggleAudio={() => {
                  if (isPlayingThis) {
                    stopAudio();
                  } else {
                    playAudio(trackId, teil.sampleDialogueOrSpeech);
                  }
                }}
              />

              {/* Official Assessment Rubric & Overview (Kept Separate from Questions) */}
              <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
                  {lang === 'en'
                    ? `Official ÖSD ${isA2 ? 'A2' : 'A1'} Assessment Criteria (${spec.timing.totalPoints} Points)`
                    : `Bewertungskriterien & Prüfungsübersicht (${spec.timing.examName} · ${spec.timing.totalPoints} Punkte)`}
                </div>
                <div
                  className={`grid grid-cols-1 divide-y divide-slate-200 sm:divide-x sm:divide-y-0 dark:divide-slate-800 ${
                    isA2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                  }`}
                >
                  {spec.overviewRows.map((row, idx) => (
                    <div
                      key={row.part}
                      className={`p-3 ${
                        idx === currentPartIndex ? 'bg-amber-50/50 dark:bg-amber-950/20' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-white">
                        <span>{row.part}</span>
                        <span className="text-blue-800 dark:text-amber-400">{row.maxPoints}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        {row.taskFormat}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        {spec.rubricRows[idx]?.criteria} &middot; {row.duration}
                      </p>
                    </div>
                  ))}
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
              ? `Applying official ÖSD ${isA2 ? 'A2' : 'A1'} assessment criteria...`
              : `Anwendung der offiziellen ÖSD ${isA2 ? 'A2' : 'A1'} Bewertungskriterien...`}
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
