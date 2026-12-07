import React, { useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Eye,
  FileEdit,
  FileText,
  MessageSquare,
  Play,
  Printer,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { SPRECHEN_TIMING } from '../data/sprechenSpec';
import { ExamSet, ExportScope } from '../types/exam';

export const OsdSprechenScreen: React.FC = () => {
  const {
    osdExamSets,
    selectedExam,
    selectExam,
    startExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    downloadDirectPdf,
    downloadDocx,
    settings,
  } = useExam();

  const lang = settings.appLanguage;
  const activeOsdExam: ExamSet =
    osdExamSets.find((e) => e.serialNumber === selectedExam.serialNumber) || osdExamSets[0];

  const [showEnglishMap, setShowEnglishMap] = useState<Record<number, boolean>>({});
  const [downloadModalExam, setDownloadModalExam] = useState<ExamSet | null>(null);
  const [dialogScope, setDialogScope] = useState<ExportScope>('OSD_SPRECHEN');
  const [dialogTab, setDialogTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [showBatchModal, setShowBatchModal] = useState(false);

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

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 space-y-5">
        {/* Header Hero Banner */}
        <section className="rounded-2xl border border-blue-900/50 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
                  ÖSD ZERTIFIKAT A1
                </span>
                <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-200">
                  {osdExamSets.length} {lang === 'en' ? 'Exam Sets' : 'Prüfungssätze'}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {SPRECHEN_TIMING.examMinutes} Min. &bull; 3 Aufgaben
                </span>
              </div>
              <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
                ÖSD SPRECHEN EXAMS (A1)
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {lang === 'en'
                  ? 'Practice authentic ÖSD A1 oral exams: Aufgabe 1 (Introducing Yourself), Aufgabe 2 (Question & Answer Cards), and Aufgabe 3 (Polite Requests & Reactions) with Redemittel, audio playback, and A4 PDF export.'
                  : 'Trainieren Sie authentische ÖSD A1-Prüfungen: Aufgabe 1 (Sich vorstellen), Aufgabe 2 (Themen- & Wortkarten) und Aufgabe 3 (Bitten & Reaktionen) inklusive Redemitteln, Audio-Wiedergabe und A4 PDF-Export.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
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

        {/* Exam Set Selector Cards (3 ÖSD Sets) */}
        <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {osdExamSets.map((exam, idx) => {
            const isSelected = exam.serialNumber === activeOsdExam.serialNumber;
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
                </div>
              </div>
            );
          })}
        </section>

        {/* Active Exam Toolbar */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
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
              onClick={() => downloadDirectPdf(activeOsdExam, 'OSD_SPRECHEN')}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
            <button
              type="button"
              onClick={() => downloadDocx(activeOsdExam, 'OSD_SPRECHEN')}
              className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-300"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>DOCX</span>
            </button>
          </div>
        </section>

        {/* Detailed Aufgabe 1, 2, 3 Breakdown */}
        <section className="space-y-4">
          {activeOsdExam.sprechenTeile.map((teil) => {
            const trackId = `osd_${activeOsdExam.serialNumber}_t${teil.teilNumber}`;
            const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
            const showEn = Boolean(showEnglishMap[teil.teilNumber]);

            return (
              <div
                key={teil.teilNumber}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-5 py-3 text-white dark:bg-slate-950">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-amber-500 px-2 py-0.5 font-mono text-[11px] font-black text-slate-950">
                      TEIL {teil.teilNumber}
                    </span>
                    <h4 className="text-sm font-bold sm:text-base">{teil.title}</h4>
                  </div>
                  <span className="font-mono text-xs text-slate-300">
                    ca. {teil.durationMinutes} Min.
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-xs italic text-slate-600 dark:text-slate-400">
                    {teil.instruction}
                  </p>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="whitespace-pre-line text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                      {teil.promptContent}
                    </p>
                    {teil.bulletPoints.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                        {teil.bulletPoints.map((bp, i) => (
                          <li key={i} className="flex items-start gap-2 font-medium">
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
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300 mb-2">
                        {AppStrings.usefulPhrasesLabel(lang)}
                      </h5>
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

                  {/* Sample Dialogue + Audio & Translation */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        {AppStrings.modelAnswerLabel(lang)}
                      </span>
                      <div className="flex items-center gap-2">
                        {teil.sampleDialogueOrSpeechEn && (
                          <button
                            type="button"
                            onClick={() =>
                              setShowEnglishMap((prev) => ({
                                ...prev,
                                [teil.teilNumber]: !prev[teil.teilNumber],
                              }))
                            }
                            className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                          >
                            {showEn
                              ? lang === 'en'
                                ? 'Hide English'
                                : 'Englisch ausblenden'
                              : lang === 'en'
                              ? 'Show English'
                              : 'Englisch zeigen'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (isPlayingThis) {
                              stopAudio();
                            } else {
                              playAudio(trackId, teil.sampleDialogueOrSpeech);
                            }
                          }}
                          className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold transition ${
                            isPlayingThis
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-blue-800 text-white hover:bg-blue-900'
                          }`}
                        >
                          {isPlayingThis ? (
                            <>
                              <Square className="h-3.5 w-3.5 fill-current" />
                              <span>{lang === 'en' ? 'Stop' : 'Stopp'}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>{lang === 'en' ? 'Play Audio' : 'Anhören'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 whitespace-pre-line text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {teil.sampleDialogueOrSpeech}
                    </p>

                    {showEn && teil.sampleDialogueOrSpeechEn && (
                      <div className="mt-3 border-t border-emerald-200/80 pt-3 dark:border-emerald-900/50">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                          {AppStrings.englishTranslationLabel(lang)}:
                        </span>
                        <p className="mt-1 whitespace-pre-line text-xs italic leading-relaxed text-slate-600 dark:text-slate-300">
                          {teil.sampleDialogueOrSpeechEn}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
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
