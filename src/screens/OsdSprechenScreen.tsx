import React, { useState } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  FileEdit,
  FileText,
  Loader2,
  MessageSquare,
  Play,
  Printer,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import {
  OsdAnswerSectionCard,
  OsdAnswerSheetTipsCard,
  OsdQuestionPaperHeader,
  OsdQuestionTaskBody,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { OSD_EXAM_SETS } from '../data/examSets';
import { SPRECHEN_TIMING } from '../data/sprechenSpec';
import { ExamSet, ExportScope } from '../types/exam';

const OSD_SET1_REFERENCE_PDF = '/assets/aistudio/A1__SD_SPRECHEN..._SET_1_5ffc6aa3.pdf';

export const OsdSprechenScreen: React.FC = () => {
  const {
    osdExamSets,
    selectedExam,
    selectExam,
    deleteExamSet,
    startExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadDocx,
    downloadResult,
    dismissDownloadResult,
    settings,
  } = useExam();

  const lang = settings.appLanguage;
  const activeOsdExam: ExamSet =
    osdExamSets.find((e) => e.serialNumber === selectedExam.serialNumber) || osdExamSets[0];

  const [showEnglishMap, setShowEnglishMap] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [showPromptEnMap, setShowPromptEnMap] = useState<Record<number, boolean>>({});
  const [downloadModalExam, setDownloadModalExam] = useState<ExamSet | null>(null);
  const [dialogScope, setDialogScope] = useState<ExportScope>('OSD_SPRECHEN');
  const [dialogTab, setDialogTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showReferencePdf, setShowReferencePdf] = useState(false);
  const [activeViewTab, setActiveViewTab] = useState<'QUESTIONS' | 'ANSWERS'>('QUESTIONS');
  const [toolbarBusy, setToolbarBusy] = useState<null | 'PDF' | 'KEY' | 'DOCX'>(null);
  const [toolbarError, setToolbarError] = useState<string | null>(null);

  const handleToolbarExport = async (kind: 'PDF' | 'KEY' | 'DOCX') => {
    if (!activeOsdExam || toolbarBusy !== null) return;
    setToolbarError(null);
    setToolbarBusy(kind);
    try {
      if (kind === 'PDF') {
        await downloadDirectPdf(activeOsdExam, 'OSD_SPRECHEN');
      } else if (kind === 'KEY') {
        await downloadSolutionPdf(activeOsdExam, 'OSD_SPRECHEN');
      } else {
        await downloadDocx(activeOsdExam, 'OSD_SPRECHEN');
      }
    } catch (err) {
      console.error('Toolbar export failed', err);
      setToolbarError(
        lang === 'en'
          ? 'Export failed. Please try again.'
          : 'Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setToolbarBusy(null);
    }
  };

  const handleOpenDownload = (
    exam: ExamSet,
    scope: ExportScope = 'OSD_SPRECHEN',
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDialogScope(scope);
    setDialogTab(tab);
    setDownloadModalExam(exam);
  };

  if (!activeOsdExam) {
    return (
      <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
        <TopNavBar title="ÖSD SPRECHEN EXAMS" showBack />
        <main className="mx-auto max-w-4xl p-6 text-center text-sm text-slate-500">
          {AppStrings.noResultsTitle(lang)}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title="ÖSD SPRECHEN EXAMS"
        subtitle={
          lang === 'en'
            ? `ÖSD Zertifikat A1 • ${osdExamSets.length} Complete Oral Exam Sets`
            : `ÖSD Zertifikat A1 • ${osdExamSets.length} vollständige Sprechen-Prüfungssätze`
        }
        showBack
      />

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 space-y-5 print:max-w-none print:p-0 print:space-y-0">
        {/* Header Hero Banner */}
        <section className="print:hidden rounded-2xl border border-blue-900/50 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
                  ÖSD ZERTIFIKAT A1
                </span>
                <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-200">
                  {osdExamSets.length}{' '}
                  {osdExamSets.length === 1
                    ? lang === 'en'
                      ? 'Exam Set'
                      : 'Prüfungssatz'
                    : lang === 'en'
                    ? 'Exam Sets'
                    : 'Prüfungssätze'}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  ca. 10 Min. &bull; 3 Aufgaben (je 25 P.)
                </span>
              </div>
              <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
                ÖSD SPRECHEN EXAMS (A1)
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {lang === 'en'
                  ? 'Authentic ÖSD Zertifikat A1 Sprechen sets: Aufgabe 1 (Introducing Yourself — 6 topic bubbles), Aufgabe 2 (Describing Picture Situations — 4 guiding questions), and Aufgabe 3 (Roleplay Dialogue in Everyday Situations).'
                  : 'Authentische ÖSD Zertifikat A1 Sprechen-Sätze: Aufgabe 1 (Über etwas sprechen / Sich vorstellen), Aufgabe 2 (Situationen beschreiben) und Aufgabe 3 (Miteinander sprechen / Rollenspiel).'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('FORMAT_REPLICATION')}
                className="flex items-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3.5 py-2.5 text-xs font-bold text-emerald-200 shadow-md transition hover:bg-emerald-500/30"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" />
                <span>{lang === 'en' ? 'AI Exam Generator' : 'KI-Generator'}</span>
              </button>
              <button
                type="button"
                onClick={() => startExam(activeOsdExam, 'OSD_SPRECHEN')}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-black text-slate-950 shadow-md transition hover:bg-amber-400"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{AppStrings.startExamBtn(lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowReferencePdf((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3.5 py-2.5 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
              >
                <Eye className="h-4 w-4 text-amber-300" />
                <span>
                  {showReferencePdf
                    ? lang === 'en'
                      ? 'Hide Set 1 PDF'
                      : 'Satz-1-PDF ausblenden'
                    : lang === 'en'
                    ? 'View Set 1 PDF'
                    : 'Satz-1-PDF ansehen'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowBatchModal(true)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-slate-700"
              >
                <Archive className="h-4 w-4 text-amber-400" />
                <span>
                  {lang === 'en'
                    ? `Batch Export (${osdExamSets.length} Sets)`
                    : `Stapel-Export (${osdExamSets.length} Sätze)`}
                </span>
              </button>
            </div>
          </div>
        </section>

        {showReferencePdf && (
          <section className="print:hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {lang === 'en'
                  ? 'ÖSD A1 Sprechen Set 1 — Reference PDF'
                  : 'ÖSD A1 Sprechen Satz 1 — Referenz-PDF'}
              </span>
              <a
                href={OSD_SET1_REFERENCE_PDF}
                download="OSD_A1_Sprechen_Set_1.pdf"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-800 px-3 py-1 text-xs font-bold text-white hover:bg-blue-900"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Download Reference PDF' : 'Referenz-PDF laden'}</span>
              </a>
            </div>
            <iframe
              title="ÖSD A1 Sprechen Set 1 Reference PDF"
              src={OSD_SET1_REFERENCE_PDF}
              className="h-[520px] w-full bg-white"
            />
          </section>
        )}

        {/* Exam Set Selector Card(s) */}
        <section
          className={`print:hidden grid grid-cols-1 gap-3 ${
            osdExamSets.length >= 3
              ? 'md:grid-cols-3'
              : osdExamSets.length === 2
              ? 'md:grid-cols-2'
              : ''
          }`}
        >
          {osdExamSets.map((exam, idx) => {
            const isSelected = exam.serialNumber === activeOsdExam.serialNumber;
            const isBuiltin = OSD_EXAM_SETS.some(
              (d) => d.serialNumber === exam.serialNumber
            );
            return (
              <div
                key={exam.serialNumber}
                onClick={() => selectExam(exam)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectExam(exam);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition flex flex-col justify-between ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/70 ring-2 ring-amber-400 shadow-md dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-blue-950 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400">
                      {exam.serialNumber}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                      <span>
                        {lang === 'en' ? `Set ${idx + 1}` : `Satz ${idx + 1}`}
                      </span>
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                    {exam.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {exam.theme}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      startExam(exam, 'OSD_SPRECHEN');
                    }}
                    className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-blue-900 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>{AppStrings.startExamBtn(lang)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAnswerKeySerial(exam.serialNumber);
                      setAnswerKeyModule('OSD_SPRECHEN');
                      navigateTo('ANSWER_KEY');
                    }}
                    className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title={AppStrings.viewSolutionsBtn(lang)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{AppStrings.viewSolutionsBtn(lang)}</span>
                  </button>
                  {!isBuiltin && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteExamSet(exam.serialNumber);
                      }}
                      className="flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400"
                      title={lang === 'en' ? 'Remove generated exam set' : 'Generierten Satz entfernen'}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* Active Exam Toolbar */}
        <section className="print:hidden flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {activeOsdExam.title}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {activeOsdExam.serialNumber} &bull; {activeOsdExam.examBoard} &bull; {activeOsdExam.theme}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                selectExam(activeOsdExam);
                navigateTo('EXAM_EDITOR');
              }}
              className="flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
            >
              <FileEdit className="h-3.5 w-3.5" />
              <span>Editor</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpenDownload(activeOsdExam, 'OSD_SPRECHEN', 'PREVIEW')}
              className="flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-800 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'A4 Preview' : 'A4 Vorschau'}</span>
            </button>
            <button
              type="button"
              disabled={toolbarBusy !== null}
              onClick={() => handleToolbarExport('PDF')}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-60 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
            >
              {toolbarBusy === 'PDF' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Printer className="h-3.5 w-3.5" />
              )}
              <span>PDF</span>
            </button>
            <button
              type="button"
              disabled={toolbarBusy !== null}
              onClick={() => handleToolbarExport('KEY')}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
            >
              {toolbarBusy === 'KEY' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              <span>{lang === 'en' ? 'Key PDF' : 'Lösung PDF'}</span>
            </button>
            <button
              type="button"
              disabled={toolbarBusy !== null}
              onClick={() => handleToolbarExport('DOCX')}
              className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 hover:bg-blue-100 disabled:opacity-60 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-300"
            >
              {toolbarBusy === 'DOCX' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              <span>DOCX</span>
            </button>
          </div>
        </section>

        {toolbarError && (
          <section
            role="alert"
            className="print:hidden flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
              <span>{toolbarError}</span>
            </div>
            <button
              type="button"
              onClick={() => setToolbarError(null)}
              className="rounded p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </section>
        )}

        {downloadResult && downloadResult.success && !downloadModalExam && !showBatchModal && (
          <section
            aria-live="polite"
            className="print:hidden flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-2.5 text-xs dark:border-emerald-800 dark:bg-emerald-950/40"
          >
            <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span className="font-bold">{downloadResult.fileName}</span>
              <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                ({downloadResult.fileSizeFormatted})
              </span>
            </div>
            <div className="flex items-center gap-2">
              {!downloadResult.isPrintAction && downloadResult.blobUrl && (
                <a
                  href={downloadResult.blobUrl}
                  download={downloadResult.fileName}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Save File' : 'Datei speichern'}</span>
                </a>
              )}
              <button
                type="button"
                onClick={dismissDownloadResult}
                className="rounded p-1 text-slate-500 hover:bg-emerald-100 dark:text-slate-300 dark:hover:bg-emerald-900/40"
                aria-label={AppStrings.close(lang)}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>
        )}

        {/* Strict Separation Switcher: Question Sheet vs Model Answers */}
        <section className="print:hidden flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white p-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveViewTab('QUESTIONS')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeViewTab === 'QUESTIONS'
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'Exam Questions (No Answers)'
                  : 'Aufgabenbogen (Ohne Antworten)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewTab('ANSWERS')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeViewTab === 'ANSWERS'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'Model Answers & Audio (Separate)'
                  : 'Musterlösungen & Audio (Getrennt)'}
              </span>
            </button>
          </div>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {SPRECHEN_TIMING.osdCode}
          </span>
        </section>

        {/* TAB 1: PURE PDF-STYLE QUESTION SHEETS IN A4 PORTRAIT (NO ANSWERS SHOWN) */}
        {activeViewTab === 'QUESTIONS' && (
          <section className="space-y-6 print:space-y-0">
            {activeOsdExam.sprechenTeile.map((teil) => (
              <article
                key={teil.teilNumber}
                className="a4-sheet mx-auto w-full max-w-[210mm] sm:min-h-[297mm] rounded-xl border border-slate-300 bg-white p-5 sm:p-[14mm] shadow-md dark:border-slate-700 dark:bg-slate-900 flex flex-col justify-between"
              >
                <div>
                  <OsdQuestionPaperHeader
                    rightTopLabel={
                      teil.teilNumber === 1
                        ? 'insgesamt ca. 10 Minuten, max. 25 Punkte'
                        : 'insgesamt ca. 10 Minuten'
                    }
                  />
                  <OsdQuestionTaskBody
                    teil={teil}
                    lang={lang}
                    showEnglish={Boolean(showPromptEnMap[teil.teilNumber])}
                    onToggleEnglish={() =>
                      setShowPromptEnMap((prev) => ({
                        ...prev,
                        [teil.teilNumber]: !prev[teil.teilNumber],
                      }))
                    }
                  />
                </div>
                <div className="mt-6 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{SPRECHEN_TIMING.versionCode} &middot; {activeOsdExam.serialNumber}</span>
                  <span>Aufgabe {teil.teilNumber} &middot; A4 Aufgabenbogen</span>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* TAB 2: SEPARATED MODEL ANSWERS, PHRASES & AUDIO */}
        {activeViewTab === 'ANSWERS' && (
          <section className="space-y-5">
            {activeOsdExam.sprechenTeile.map((teil) => {
              const trackId = `osd_${activeOsdExam.serialNumber}_t${teil.teilNumber}`;
              const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
              const showEn = showEnglishMap[teil.teilNumber] ?? true;

              return (
                <OsdAnswerSectionCard
                  key={teil.teilNumber}
                  teil={teil}
                  lang={lang}
                  showEnglish={showEn}
                  onToggleEnglish={() =>
                    setShowEnglishMap((prev) => ({
                      ...prev,
                      [teil.teilNumber]: !(prev[teil.teilNumber] ?? true),
                    }))
                  }
                  isPlaying={isPlayingThis}
                  onToggleAudio={() => {
                    if (isPlayingThis) {
                      stopAudio();
                    } else {
                      playAudio(trackId, teil.sampleDialogueOrSpeech);
                    }
                  }}
                />
              );
            })}
            <OsdAnswerSheetTipsCard />
          </section>
        )}
      </main>

      {downloadModalExam && (
        <DownloadExamDialog
          examSet={downloadModalExam}
          initialScope={dialogScope}
          initialTab={dialogTab}
          isOpen={!!downloadModalExam}
          onClose={() => setDownloadModalExam(null)}
        />
      )}

      {showBatchModal && (
        <BatchModuleDownloadDialog
          initialModule="OSD_SPRECHEN"
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </div>
  );
};
