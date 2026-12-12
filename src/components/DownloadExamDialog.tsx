import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  CheckCircle,
  Copy,
  Download,
  Eye,
  FileCheck2,
  FileDown,
  FileText,
  Loader2,
  Maximize2,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from './BatchModuleDownloadDialog';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { getSprechenSpec } from '../data/sprechenSpec';
import { ExamExportManager } from '../services/exportManager';
import { DownloadResult, ExamModuleType, ExamSet, ExportScope, isA2ExamSet } from '../types/exam';

interface DownloadExamDialogProps {
  examSet: ExamSet;
  initialScope?: ExportScope;
  initialTab?: 'OPTIONS' | 'PREVIEW';
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadExamDialog: React.FC<DownloadExamDialogProps> = ({
  examSet,
  initialScope = 'FULL_BOOKLET',
  initialTab = 'OPTIONS',
  isOpen,
  onClose,
}) => {
  const {
    osdExamSets,
    osdA2ExamSets,
    settings,
    updateSettings,
    candidateDetails,
    downloadResult,
    dismissDownloadResult,
    downloadPdf,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadDocx,
    downloadHtml,
  } = useExam();
  const lang = settings.appLanguage;
  const isA2 = isA2ExamSet(examSet);
  const examModType: ExamModuleType = isA2 ? 'OSD_A2_SPRECHEN' : 'OSD_SPRECHEN';
  const spec = getSprechenSpec(isA2);
  const normalizedInitialScope: ExportScope =
    initialScope === 'OSD_SPRECHEN' || initialScope === 'OSD_A2_SPRECHEN'
      ? examModType
      : initialScope;
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [selectedScope, setSelectedScope] = useState<ExportScope>(normalizedInitialScope);
  const [activeTab, setActiveTab] = useState<'OPTIONS' | 'PREVIEW'>(initialTab);
  const [previewZoom, setPreviewZoom] = useState<number>(1.0);
  const [includeAnswers, setIncludeAnswers] = useState<boolean>(settings.includeAnswerKeyInExport);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  // Generate authentic preview HTML
  const previewHtml = useMemo(() => {
    return ExamExportManager.generateHtmlExport(
      examSet,
      selectedScope,
      settings,
      candidateDetails,
      includeAnswers
    );
  }, [examSet, selectedScope, settings, candidateDetails, includeAnswers]);

  const applyIframeZoom = () => {
    const doc = previewIframeRef.current?.contentDocument;
    if (doc?.documentElement) {
      doc.documentElement.style.zoom = String(previewZoom);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setSelectedScope(normalizedInitialScope);
      setActiveTab(initialTab);
      setIncludeAnswers(settings.includeAnswerKeyInExport);
    }
  }, [isOpen, normalizedInitialScope, initialTab, settings.includeAnswerKeyInExport]);

  useEffect(() => {
    applyIframeZoom();
  }, [previewZoom, activeTab]);

  if (!isOpen) return null;

  const handleClose = () => {
    dismissDownloadResult();
    setExportError(null);
    onClose();
  };

  const runExport = async (actionKey: string, task: () => Promise<DownloadResult>) => {
    if (busyAction) return;
    setExportError(null);
    setBusyAction(actionKey);
    try {
      await task();
    } catch (err) {
      console.error('Export failed', err);
      setExportError(
        lang === 'en'
          ? 'Export failed while preparing the file. Please try again.'
          : 'Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(previewHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2500);
  };

  const isFullBooklet = selectedScope === 'FULL_BOOKLET';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-xs overflow-y-auto">
      <div
        className={`my-auto w-full transition-all duration-200 rounded-2xl bg-white shadow-2xl dark:bg-slate-900 dark:text-white flex flex-col ${
          activeTab === 'PREVIEW'
            ? 'max-w-5xl h-[92vh]'
            : 'max-w-xl max-h-[92vh] overflow-y-auto'
        }`}
      >
        {/* Dialog Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-5 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-black uppercase tracking-widest ${
                    isA2 ? 'bg-cyan-400 text-slate-950' : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {isA2 ? 'A2 ZERTIFIKAT PRÜFUNG' : 'A1 ZERTIFIKAT PRÜFUNG'}
                </span>
                <h3 className="text-sm font-bold sm:text-base">
                  {lang === 'en'
                    ? 'Official Exam Materials'
                    : 'Amtliche Prüfungsunterlagen'}
                </h3>
              </div>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {examSet.serialNumber} &bull; {examSet.title}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {/* View Mode Toggle: Options vs Live Preview */}
            <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('OPTIONS')}
                className={`rounded-md px-2.5 py-1 transition ${
                  activeTab === 'OPTIONS'
                    ? 'bg-white text-blue-900 shadow-xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {lang === 'en' ? 'Download Options' : 'Export & Download'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('PREVIEW')}
                className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                  activeTab === 'PREVIEW'
                    ? 'bg-blue-900 text-white shadow-xs dark:bg-blue-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Authentic Preview' : 'A4 Vorschau'}</span>
              </button>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 ml-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tab 1: Export Options */}
        {activeTab === 'OPTIONS' && (
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            {exportError && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                  <span>{exportError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExportError(null)}
                  className="rounded p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {downloadResult && downloadResult.success ? (
              /* Success Card */
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-900/50 dark:bg-green-950/40">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-bold text-sm">
                    {lang === 'en' ? 'Exam File Ready!' : 'Prüfungsdatei erfolgreich bereitgestellt!'}
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 break-all">
                  {downloadResult.fileName}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {downloadResult.savedPathDescription}
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Format: {downloadResult.mimeType} &bull; Größe: {downloadResult.fileSizeFormatted}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {!downloadResult.isPrintAction && downloadResult.blobUrl && (
                    <a
                      href={downloadResult.blobUrl}
                      download={downloadResult.fileName}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-800"
                    >
                      <Download className="h-4 w-4" />
                      <span>{lang === 'en' ? 'Save File' : 'Datei speichern'}</span>
                    </a>
                  )}
                  <button
                    onClick={() => setActiveTab('PREVIEW')}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{lang === 'en' ? 'View Layout in App' : 'Prüfungslayout ansehen'}</span>
                  </button>
                  <button
                    onClick={dismissDownloadResult}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                  >
                    {lang === 'en' ? 'Download Another' : 'Weiterer Export'}
                  </button>
                </div>
              </div>
            ) : null}

            {/* Scope Selector: Full Booklet vs Individual Module */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                {lang === 'en' ? 'Select Exam Document Scope:' : 'Prüfungsumfang wählen:'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedScope('FULL_BOOKLET')}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                    isFullBooklet
                      ? 'border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-blue-800 dark:text-blue-400" />
                    <span className="font-bold text-xs text-blue-950 dark:text-white">
                      {lang === 'en' ? 'Complete Exam Booklet' : 'Komplettes Prüfungsheft'}
                    </span>
                  </div>
                  <span className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? includeAnswers
                        ? `Speaking Tasks (Teil 1–${examSet.sprechenTeile.length}) + Solutions Appendix`
                        : `Complete Speaking Tasks (Teil 1–${examSet.sprechenTeile.length}) — Student Copy`
                      : includeAnswers
                      ? `Sprechen-Aufgabenheft (Teil 1–${examSet.sprechenTeile.length}) + Lösungen`
                      : `Komplettes Sprechen-Aufgabenheft (Teil 1–${examSet.sprechenTeile.length}) — Schülerexemplar`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedScope(examModType)}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                    !isFullBooklet
                      ? 'border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                    <span className="font-bold text-xs text-slate-950 dark:text-white">
                      {lang === 'en' ? 'Single Format Sheet' : 'Einzelnes Modul'}
                    </span>
                  </div>
                  <span className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {isA2 ? 'A2 ÖSD SPRECHEN EXAMS' : 'A1 ÖSD SPRECHEN EXAMS'}
                  </span>
                </button>
              </div>
            </div>

            {/* Sub-selector for single module */}
            {!isFullBooklet && (
              <div className="grid grid-cols-1 gap-1.5 pt-1">
                {([examModType] as ExamModuleType[]).map((mod) => {
                  const isModSelected = selectedScope === mod;
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setSelectedScope(mod)}
                      className={`rounded-lg py-1.5 text-center text-xs font-bold transition ${
                        isModSelected
                          ? 'bg-blue-800 text-white shadow-xs'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isA2 ? 'A2 ÖSD SPRECHEN EXAMS' : 'A1 ÖSD SPRECHEN EXAMS'}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Authentic German Exam Feature Verification Banner */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900 dark:text-blue-300">
                  <ShieldCheck className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {lang === 'en'
                      ? `Authentic ÖSD ${isA2 ? 'A2' : 'A1'} Examination Standard`
                      : `Amtlicher ÖSD ${isA2 ? 'A2' : 'A1'} Prüfungslayout-Standard`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('PREVIEW')}
                  className="text-[11px] font-bold text-blue-700 underline hover:text-blue-900 dark:text-blue-300"
                >
                  {lang === 'en' ? 'Preview Format →' : 'Vorschau ansehen →'}
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>
                    ÖSD {isA2 ? 'A2' : 'A1'} Sprechen (Aufgabe 1–{examSet.sprechenTeile.length})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Aufgabenkarten, Bilder &amp; {spec.timing.totalPoints}-P.-Schema</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>DIN A4 Seitenränder ({settings.a4MarginMm}mm)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Direkt-PDF, DOCX &amp; Offline-HTML</span>
                </div>
              </div>
            </div>

            {/* Toggle: Include Separated Official Solutions & Tips Appendix */}
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 px-3.5 py-2.5 transition hover:bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/20">
              <input
                type="checkbox"
                checked={includeAnswers}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setIncludeAnswers(checked);
                  updateSettings({ includeAnswerKeyInExport: checked });
                }}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
              />
              <div>
                <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'en'
                    ? 'Include Official Solutions, Translations & High-Score Tips (Appendix)'
                    : 'Offizielle Musterlösungen, Übersetzungen & Bewertung anhängen'}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
                  {includeAnswers
                    ? lang === 'en'
                      ? `Question pages stay answer-free; bilingual solutions, phrases, ${spec.timing.totalPoints}-pt rubric & tips start on a new page.`
                      : `Aufgabenbögen bleiben ohne Antworten; Lösungen, Redemittel, ${spec.timing.totalPoints}-P.-Schema & Tipps folgen auf einer neuen Seite.`
                    : lang === 'en'
                    ? 'Student-only exam sheets without solution pages (use the separate section below for keys).'
                    : 'Nur Prüfungsbögen ohne Lösungsanhang (Schlüssel unten separat laden).'}
                </span>
              </div>
            </label>

            {/* Main Download Options */}
            <div className="space-y-2 pt-1">
              {/* Option 1A: Direct Vector PDF (.pdf) */}
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() =>
                  runExport('DIRECT_PDF', () =>
                    downloadDirectPdf(examSet, selectedScope, includeAnswers)
                  )
                }
                className="group flex w-full items-center justify-between rounded-xl border border-red-200 bg-red-50/40 p-3.5 text-left transition hover:border-red-400 hover:bg-red-50 disabled:opacity-60 dark:border-red-900/50 dark:bg-red-950/20 dark:hover:border-red-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs">
                    {busyAction === 'DIRECT_PDF' ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <FileDown className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {lang === 'en' ? 'Download Direct PDF (.pdf)' : 'Direkt-PDF herunterladen (.pdf)'}
                      </span>
                      <span className="rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white uppercase tracking-wider">
                        A4 PDF
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'en'
                        ? includeAnswers
                          ? 'Saves DIN A4 exam sheets + bilingual solutions & scoring tips'
                          : 'Saves a ready-to-print vector DIN A4 PDF file directly'
                        : includeAnswers
                        ? 'Speichert DIN A4 Prüfungsbogen + Musterlösungen & Tipps'
                        : 'Speichert sofort eine druckfertige DIN A4 PDF-Datei'}
                    </p>
                  </div>
                </div>
                <FileDown className="h-5 w-5 text-red-500 group-hover:text-red-700 transition" />
              </button>

              {/* Dedicated Document Download Section: Official Answers & Evaluation Rubrics */}
              <div className="rounded-xl border-2 border-emerald-600/30 bg-emerald-50/50 p-3.5 dark:border-emerald-800/60 dark:bg-emerald-950/20 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white shrink-0">
                      <FileCheck2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-emerald-950 dark:text-emerald-200">
                          {lang === 'en'
                            ? 'Answers & Evaluation Document Section'
                            : 'Separater Download: Antworten & Bewertungsbögen'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {lang === 'en'
                          ? `Model dialogues, English translations & BEWERTUNG SPRECHEN (${spec.timing.totalPoints} pt)`
                          : `Musterdialoge, Übersetzungen & BEWERTUNG SPRECHEN (${spec.timing.totalPoints} P.)`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedScope('ANSWER_KEY');
                      setActiveTab('PREVIEW');
                    }}
                    className="rounded-lg border border-emerald-300 bg-white px-2 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 shrink-0"
                  >
                    {lang === 'en' ? 'Preview' : 'Vorschau'}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => runExport('SOL_PDF', () => downloadSolutionPdf(examSet, selectedScope))}
                    className="flex items-center justify-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
                  >
                    {busyAction === 'SOL_PDF' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <FileDown className="h-3.5 w-3.5" />
                    )}
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => runExport('SOL_DOCX', () => downloadDocx(examSet, 'ANSWER_KEY'))}
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                  >
                    {busyAction === 'SOL_DOCX' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <FileText className="h-3.5 w-3.5" />
                    )}
                    <span>DOCX</span>
                  </button>
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => runExport('SOL_PRINT', () => downloadPdf(examSet, 'ANSWER_KEY'))}
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                  >
                    {busyAction === 'SOL_PRINT' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Printer className="h-3.5 w-3.5" />
                    )}
                    <span>{lang === 'en' ? 'Print' : 'Druck'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => runExport('SOL_HTML', () => downloadHtml(examSet, 'ANSWER_KEY'))}
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                  >
                    {busyAction === 'SOL_HTML' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>HTML</span>
                  </button>
                </div>
              </div>

              {/* Option 1C: Browser A4 Print Sheet */}
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() =>
                  runExport('PRINT', () => downloadPdf(examSet, selectedScope, includeAnswers))
                }
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-slate-400 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {busyAction === 'PRINT' ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <Printer className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {lang === 'en' ? 'Print A4 Exam Sheet' : 'A4 Druckbogen drucken'}
                      </span>
                      <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[9px] font-extrabold text-white uppercase tracking-wider">
                        Print
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'en'
                        ? 'Opens browser print dialog with authentic A4 layout'
                        : 'Öffnet den A4-Druckdialog mit amtlichem Prüfungslayout'}
                    </p>
                  </div>
                </div>
                <Printer className="h-5 w-5 text-slate-400 group-hover:text-slate-700 transition" />
              </button>

              {/* Option 2: DOCX (Word Document) */}
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() =>
                  runExport('DOCX', () => downloadDocx(examSet, selectedScope, includeAnswers))
                }
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-blue-400 hover:bg-blue-50/50 disabled:opacity-60 dark:border-slate-800 dark:hover:border-blue-800 dark:hover:bg-blue-950/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                    {busyAction === 'DOCX' ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <FileText className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {lang === 'en' ? 'Download Word Document (.doc)' : 'Word-Dokument herunterladen (.doc)'}
                      </span>
                      <span className="rounded bg-blue-700 px-1.5 py-0.5 text-[9px] font-extrabold text-white uppercase tracking-wider">
                        Word DOCX
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'en'
                        ? 'Editable Word-compatible file formatted for DIN A4 printing'
                        : 'Bearbeitbares Word-Dokument im amtlichen DIN A4 Prüfungsformat'}
                    </p>
                  </div>
                </div>
                <FileDown className="h-5 w-5 text-slate-400 group-hover:text-blue-700 transition" />
              </button>

              {/* Option 3: Standalone HTML (Print-Ready) */}
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() =>
                  runExport('HTML', () => downloadHtml(examSet, selectedScope, includeAnswers))
                }
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-emerald-400 hover:bg-emerald-50/50 disabled:opacity-60 dark:border-slate-800 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                    {busyAction === 'HTML' ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <Download className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {lang === 'en' ? 'Download A4 HTML Exam File' : 'HTML-Prüfungsdatei herunterladen'}
                      </span>
                      <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white uppercase tracking-wider">
                        Offline HTML
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'en'
                        ? 'Standalone file that opens in any browser for offline use'
                        : 'Eigenständige Datei zur Offline-Nutzung & Druck in jedem Browser'}
                    </p>
                  </div>
                </div>
                <FileDown className="h-5 w-5 text-slate-400 group-hover:text-emerald-600 transition" />
              </button>

              {/* Option 4: Batch Download Shortcut */}
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 dark:border-amber-700/60 dark:bg-amber-950/20 mt-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-slate-950 font-black shrink-0">
                      <Archive className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-bold text-xs text-amber-950 dark:text-amber-200">
                        {(() => {
                          const count = isA2 ? osdA2ExamSets.length : osdExamSets.length;
                          const lvl = isA2 ? 'A2' : 'A1';
                          return lang === 'en'
                            ? `Download all ${count} ${lvl} exams as a batch?`
                            : `Alle ${count} ${lvl}-Prüfungen im Stapel herunterladen?`;
                        })()}
                      </span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {lang === 'en'
                          ? 'Get the full speaking practice sets + model dialogues in DOCX, PDF, or ZIP.'
                          : 'Alle Prüfungssätze inklusive Musterdialogen als DOCX-, PDF- oder ZIP-Paket.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBatchModal(true)}
                    className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400 transition shrink-0 shadow-xs"
                  >
                    {lang === 'en' ? 'Batch Export' : 'Stapel-Export'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Authentic A4 Live Preview Pane */}
        {activeTab === 'PREVIEW' && (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-100 dark:bg-slate-950">
            {/* Preview Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900 shrink-0">
              {/* Scope Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                <span className="font-bold text-slate-500 dark:text-slate-400 mr-1 text-[11px]">
                  {lang === 'en' ? 'Scope:' : 'Umfang:'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedScope('FULL_BOOKLET')}
                  className={`rounded-md px-2.5 py-1 font-semibold transition ${
                    isFullBooklet
                      ? 'bg-blue-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {lang === 'en' ? 'Complete Booklet' : 'Komplettheft'}
                </button>
                {([examModType] as ExamModuleType[]).map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setSelectedScope(mod)}
                    className={`rounded-md px-2 py-1 font-semibold transition ${
                      selectedScope === mod
                        ? 'bg-blue-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {isA2 ? 'A2 ÖSD SPRECHEN' : 'A1 ÖSD SPRECHEN'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedScope('ANSWER_KEY')}
                  className={`rounded-md px-2 py-1 font-semibold transition ${
                    selectedScope === 'ANSWER_KEY'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300'
                  }`}
                >
                  {lang === 'en' ? 'Answers & Rubric' : 'Antworten & Bewertung'}
                </button>
              </div>

              {/* Action Buttons + Zoom */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-0.5 rounded-lg border border-slate-300 bg-slate-50 px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
                    disabled={previewZoom <= 0.6}
                    className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
                    title={lang === 'en' ? 'Zoom out' : 'Verkleinern'}
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[42px] text-center font-mono text-[11px] font-bold text-slate-800 tabular-nums dark:text-amber-300">
                    {Math.round(previewZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                    disabled={previewZoom >= 1.4}
                    className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
                    title={lang === 'en' ? 'Zoom in' : 'Vergrößern'}
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  {previewZoom !== 1.0 && (
                    <button
                      type="button"
                      onClick={() => setPreviewZoom(1.0)}
                      className="ml-0.5 border-l border-slate-200 pl-1.5 pr-1 text-[10px] font-bold text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                      title={lang === 'en' ? 'Reset zoom' : 'Zurücksetzen'}
                      aria-label="Reset zoom"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runExport('DIRECT_PDF', () =>
                      downloadDirectPdf(examSet, selectedScope, includeAnswers)
                    )
                  }
                  className="flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-60 whitespace-nowrap"
                  title="PDF direkt herunterladen"
                >
                  {busyAction === 'DIRECT_PDF' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileDown className="h-3.5 w-3.5" />
                  )}
                  <span>{lang === 'en' ? 'Download PDF' : 'PDF laden'}</span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runExport('PRINT', () => downloadPdf(examSet, selectedScope, includeAnswers))
                  }
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  title="A4 PDF drucken / als PDF speichern"
                >
                  {busyAction === 'PRINT' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Printer className="h-3.5 w-3.5" />
                  )}
                  <span>{lang === 'en' ? 'Print' : 'Drucken'}</span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runExport('DOCX', () => downloadDocx(examSet, selectedScope, includeAnswers))
                  }
                  className="flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap"
                  title="Word DOCX herunterladen"
                >
                  {busyAction === 'DOCX' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span>DOCX</span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runExport('HTML', () => downloadHtml(examSet, selectedScope, includeAnswers))
                  }
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  title="HTML-Datei herunterladen"
                >
                  {busyAction === 'HTML' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span>HTML</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  title="HTML-Code in Zwischenablage kopieren"
                >
                  {copiedHtml ? (
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedHtml ? (lang === 'en' ? 'Copied!' : 'Kopiert!') : 'Code'}</span>
                </button>
              </div>
            </div>

            {/* Embedded Iframe Previewing Authentic Typeset Document */}
            <div className="flex-1 p-3 sm:p-5 overflow-auto flex justify-center">
              <div className="w-full max-w-[850px] bg-white shadow-xl rounded-md border border-slate-300 dark:border-slate-700 overflow-hidden min-h-[600px] h-full">
                <iframe
                  ref={previewIframeRef}
                  onLoad={applyIframeZoom}
                  title={`Authentic ÖSD ${isA2 ? 'A2' : 'A1'} Exam Preview`}
                  srcDoc={previewHtml}
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-same-origin allow-scripts"
                />
              </div>
            </div>
          </div>
        )}

        {/* Dialog Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 p-3 sm:px-5 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-900/80">
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Norm:</span>
            <span>{spec.timing.examName}</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg px-4 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {AppStrings.close(lang)}
          </button>
        </div>
      </div>

      {showBatchModal && (
        <BatchModuleDownloadDialog
          initialModule={selectedScope === 'FULL_BOOKLET' ? examModType : selectedScope}
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </div>
  );
};
