import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  Eye,
  FileText,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import {
  OsdAnswerSectionCard,
  OsdAnswerSheetTipsCard,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { SPRECHEN_RUBRIC_ROWS } from '../data/sprechenSpec';
import { EXAM_MODULES, ExamModuleType, ExportScope } from '../types/exam';

export const AnswerKeyScreen: React.FC = () => {
  const {
    osdExamSets,
    answerKeySelectedSerial,
    setAnswerKeySerial,
    answerKeySelectedModule,
    setAnswerKeyModule,
    downloadSolutionPdf,
    downloadDocx,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    settings,
  } = useExam();
  const lang = settings.appLanguage;
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [dialogScope, setDialogScope] = useState<ExportScope>(answerKeySelectedModule);
  const [dialogTab, setDialogTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [showEnMap, setShowEnMap] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [busyFormat, setBusyFormat] = useState<null | 'PDF' | 'DOCX'>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleSolutionExport = async (kind: 'PDF' | 'DOCX') => {
    if (!currentExam || busyFormat !== null) return;
    setExportError(null);
    setBusyFormat(kind);
    try {
      if (kind === 'PDF') {
        await downloadSolutionPdf(currentExam, answerKeySelectedModule);
      } else {
        await downloadDocx(currentExam, 'ANSWER_KEY');
      }
      setDialogScope('ANSWER_KEY');
      setDialogTab('OPTIONS');
      setShowDownloadModal(true);
    } catch (err) {
      console.error('Answer key export failed', err);
      setExportError(
        lang === 'en'
          ? 'Failed to export solution sheet. Please try again.'
          : 'Lösungs-Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setBusyFormat(null);
    }
  };

  const activeBankSets = osdExamSets;

  const currentExam = useMemo(() => {
    return (
      activeBankSets.find((e) => e.serialNumber === answerKeySelectedSerial) ||
      activeBankSets[0]
    );
  }, [activeBankSets, answerKeySelectedSerial]);

  if (!currentExam) {
    return (
      <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
        <TopNavBar title={AppStrings.officialSolutionsTitle(lang)} showBack />
        <main className="mx-auto max-w-4xl p-6 text-center text-sm text-slate-500">
          {AppStrings.noResultsTitle(lang)}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.officialSolutionsTitle(lang)}
        subtitle={`${currentExam.serialNumber} • ${currentExam.title}`}
        showBack
      />
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        {/* Title ON TOP OF EVERY EXAM */}
        <div className="mb-4 overflow-hidden rounded-xl border border-blue-900/40 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-3.5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-800/60 pb-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-black uppercase tracking-widest text-slate-950 shadow-xs">
                A1 ZERTIFIKAT PRÜFUNG
              </span>
              <span className="font-mono text-xs font-bold text-amber-400">
                {currentExam.serialNumber}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-300">
              Offizielle Modell-Lösungen (Getrennt vom Aufgabenbogen) &bull; {currentExam.title}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-300">
            <strong>Themenschwerpunkt:</strong> {currentExam.theme}
          </p>
        </div>

        {/* Serial Number Selector Chips */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {lang === 'en' ? 'Select Exam Set:' : 'Prüfungssatz wählen:'}
          </label>
          <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {activeBankSets.map((exam, idx) => {
              const isSelected = exam.serialNumber === currentExam.serialNumber;
              return (
                <button
                  key={exam.serialNumber}
                  onClick={() => setAnswerKeySerial(exam.serialNumber)}
                  className={`flex flex-col items-center rounded-lg px-3 py-1.5 text-center transition shrink-0 ${
                    isSelected
                      ? 'bg-blue-800 text-white shadow-xs font-bold'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono text-xs">{exam.serialNumber}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    {lang === 'en' ? `Set ${idx + 1}` : `Satz ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Module Banner Bar */}
        <div className="mt-4 grid grid-cols-1 gap-2">
          {(Object.keys(EXAM_MODULES) as ExamModuleType[]).map((mod) => {
            const isSelected = mod === answerKeySelectedModule;
            const info = EXAM_MODULES[mod];
            return (
              <button
                key={mod}
                onClick={() => {
                  setAnswerKeyModule(mod);
                  if (osdExamSets[0]) {
                    setAnswerKeySerial(osdExamSets[0].serialNumber);
                  }
                }}
                className={`rounded-lg py-2 text-center text-xs font-bold transition ${
                  isSelected
                    ? 'bg-blue-800 text-white shadow-xs ring-1 ring-blue-700'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {lang === 'en' ? info.displayName : info.germanName}
              </button>
            );
          })}
        </div>

        {/* Export Banner Card with PDF, DOCX, and Complete Booklet */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300">
              {lang === 'en' ? 'Official A4 Solution Sheet' : 'Amtliche A4 Druckversion'}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Model dialogues, speaking rubrics & English translations'
                : 'Musterdialoge, Bewertungsbogen & englische Übersetzungen'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setDialogScope('ANSWER_KEY');
                setDialogTab('PREVIEW');
                setShowDownloadModal(true);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300"
            >
              <Eye className="h-3.5 w-3.5 text-purple-700 dark:text-purple-400" />
              <span>{lang === 'en' ? 'A4 Layout Preview' : 'Amtliche A4 Vorschau'}</span>
            </button>
            <button
              type="button"
              disabled={busyFormat !== null}
              onClick={() => handleSolutionExport('PDF')}
              className="flex items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            >
              {busyFormat === 'PDF' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-red-600" />
              ) : (
                <Printer className="h-3.5 w-3.5 text-red-600" />
              )}
              <span>A4 PDF</span>
            </button>
            <button
              type="button"
              disabled={busyFormat !== null}
              onClick={() => handleSolutionExport('DOCX')}
              className="flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 transition hover:bg-blue-100 disabled:opacity-60 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
            >
              {busyFormat === 'DOCX' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-700" />
              ) : (
                <FileText className="h-3.5 w-3.5 text-blue-700" />
              )}
              <span>DOCX</span>
            </button>
            <button
              onClick={() => setShowBatchModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 transition hover:bg-amber-400 shadow-xs"
              title={`Alle ${activeBankSets.length} Modulprüfungen & Musterlösungen im Stapel`}
            >
              <Archive className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? `Batch: All ${activeBankSets.length} Sets`
                  : `Stapel: Alle ${activeBankSets.length} Sätze`}
              </span>
            </button>
            <button
              onClick={() => {
                setDialogScope('FULL_BOOKLET');
                setDialogTab('OPTIONS');
                setShowDownloadModal(true);
              }}
              className="flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-400/60 px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-500/30 dark:text-amber-300"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Full Booklet + Solutions' : 'Komplettheft + Lösungen'}</span>
            </button>
          </div>
        </div>

        {exportError && (
          <div
            role="alert"
            className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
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

        {/* ÖSD Sprechen Model Dialogues & Keys (Strictly Separate from Questions) */}
        <div className="mt-5 space-y-5">
          {currentExam.sprechenTeile.map((teil) => {
            const trackId = `key_${currentExam.serialNumber}_t${teil.teilNumber}`;
            const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
            return (
              <OsdAnswerSectionCard
                key={teil.teilNumber}
                teil={teil}
                lang={lang}
                showEnglish={showEnMap[teil.teilNumber] ?? true}
                onToggleEnglish={() =>
                  setShowEnMap((prev) => ({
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

          {/* Official Examiner Scoring Rubric */}
          <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 bg-slate-100 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
              BEWERTUNG SPRECHEN &middot; ÖSD ZERTIFIKAT A1 (75 PUNKTE)
            </div>
            <div className="p-5 space-y-2 text-xs text-slate-800 dark:text-slate-200">
              {SPRECHEN_RUBRIC_ROWS.map((row) => (
                <div
                  key={row.part}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-b-0 dark:border-slate-800"
                >
                  <div>
                    <strong className="font-bold text-slate-950 dark:text-white">
                      {row.part}:
                    </strong>{' '}
                    <span className="text-slate-600 dark:text-slate-300">{row.criteria}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 dark:text-amber-400">
                    = {row.total}
                  </span>
                </div>
              ))}
              <div className="pt-2 font-mono text-xs font-bold text-slate-900 dark:text-white">
                GESAMTERGEBNIS: [ &nbsp; / 75 Punkte ] &bull; BESTANDEN ab 45 Punkten
              </div>
            </div>
          </div>

          <OsdAnswerSheetTipsCard />
        </div>
      </main>

      {showDownloadModal && (
        <DownloadExamDialog
          examSet={currentExam}
          initialScope={dialogScope}
          initialTab={dialogTab}
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
        />
      )}

      {showBatchModal && (
        <BatchModuleDownloadDialog
          initialModule={answerKeySelectedModule}
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </div>
  );
};
