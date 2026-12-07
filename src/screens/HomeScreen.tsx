import React, { useState, useMemo } from 'react';
import {
  Archive,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  FileEdit,
  FileText,
  LayoutGrid,
  List,
  MessageSquare,
  Play,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { EXAM_MODULES, ExamModuleType, ExamSet, ExportScope } from '../types/exam';

export const HomeScreen: React.FC = () => {
  const {
    examSets,
    osdExamSets,
    selectedModule,
    selectModule,
    startExam,
    selectExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    attempts,
    settings,
    downloadDirectPdf,
    downloadDocx,
    downloadBatchPdf,
    downloadBatchDocx,
    downloadBatchZip,
  } = useExam();
  const lang = settings.appLanguage;
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModalExam, setDownloadModalExam] = useState<ExamSet | null>(null);
  const [batchModalModule, setBatchModalModule] = useState<ExamModuleType | 'FULL_BOOKLET' | null>(null);
  const [dialogInitialScope, setDialogInitialScope] = useState<ExportScope>('SPRECHEN');
  const [dialogInitialTab, setDialogInitialTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeSets = useMemo(() => {
    return selectedModule === 'OSD_SPRECHEN' ? osdExamSets : examSets;
  }, [selectedModule, osdExamSets, examSets]);

  const filteredSets = useMemo(() => {
    if (!searchQuery.trim()) return activeSets;
    const q = searchQuery.toLowerCase();
    return activeSets.filter(
      (set) =>
        set.title.toLowerCase().includes(q) ||
        set.serialNumber.toLowerCase().includes(q) ||
        set.theme.toLowerCase().includes(q)
    );
  }, [activeSets, searchQuery]);

  const moduleAttempts = useMemo(() => {
    return attempts.filter((a) => a.moduleName === selectedModule);
  }, [attempts, selectedModule]);

  const completedCount = moduleAttempts.length;
  const avgScore =
    completedCount > 0
      ? Math.round(
          moduleAttempts.reduce((acc, curr) => acc + curr.percentage, 0) / completedCount
        )
      : 0;

  const handleOpenDownload = (
    exam: ExamSet,
    scope: ExportScope = selectedModule,
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDialogInitialScope(scope);
    setDialogInitialTab(tab);
    setDownloadModalExam(exam);
  };

  const activeCount = activeSets.length;
  const activeModLabel =
    selectedModule === 'OSD_SPRECHEN'
      ? 'ÖSD SPRECHEN EXAMS'
      : lang === 'en'
      ? EXAM_MODULES[selectedModule].displayName
      : EXAM_MODULES[selectedModule].germanName;

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar />
      <main className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        {/* Official Header / Hero Section */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 text-white shadow-xl border border-blue-900/60">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 ring-1 ring-amber-500/40">
                <Sparkles className="h-3.5 w-3.5" />
                Goethe-Institut &bull; ÖSD Zertifikat A1
              </span>
              <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200">
                {examSets.length} Goethe Sprechen + {osdExamSets.length} ÖSD Sprechen
              </span>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                A4 PDF &amp; DOCX Export
              </span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl text-white">
              {AppStrings.heroTitle(lang)}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {AppStrings.heroDescription(lang)}
            </p>
            {/* Quick action bar */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setBatchModalModule(selectedModule)}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 px-4 py-2 text-xs font-black text-slate-950 shadow-md transition hover:brightness-105"
              >
                <Archive className="h-4 w-4" />
                <span>
                  {lang === 'en'
                    ? `Batch Download: All ${activeCount} ${activeModLabel}`
                    : `Stapel-Download: Alle ${activeCount} ${activeModLabel}`}
                </span>
              </button>
              <button
                onClick={() => navigateTo('OSD_SPRECHEN')}
                className="flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 shadow-md transition hover:bg-amber-500/25"
              >
                <MessageSquare className="h-4 w-4 text-amber-300" />
                <span>ÖSD SPRECHEN EXAMS</span>
              </button>
              <button
                onClick={() => navigateTo('DOWNLOAD')}
                className="flex items-center gap-2 rounded-xl bg-slate-800/90 border border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-200 shadow-md transition hover:bg-slate-700 hover:text-white"
              >
                <Download className="h-4 w-4 text-amber-400" />
                <span>
                  {lang === 'en' ? 'Open Download Center' : 'Download-Zentrum'}
                </span>
              </button>
              {activeSets[0] && (
                <button
                  onClick={() => handleOpenDownload(activeSets[0], selectedModule, 'PREVIEW')}
                  className="flex items-center gap-2 rounded-xl bg-blue-800/90 border border-blue-700/80 px-3.5 py-2 text-xs font-bold text-white shadow-md transition hover:bg-blue-700"
                >
                  <Eye className="h-4 w-4 text-amber-300" />
                  <span>
                    {lang === 'en'
                      ? 'Authentic A4 Layout Preview'
                      : 'Amtliche A4 Layout-Vorschau'}
                  </span>
                </button>
              )}
              <button
                onClick={() => navigateTo('ANSWER_KEY')}
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>{AppStrings.officialSolutionsTitle(lang)}</span>
              </button>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        </section>

        {/* Module Selection Pills (GOETHE SPRECHEN EXAMS on the left, ÖSD SPRECHEN EXAMS on the right) */}
        <section className="mt-6">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {AppStrings.selectModulePrompt(lang)}
            </h3>
            <span className="text-[11px] text-slate-500">
              {lang === 'en' ? 'Official Goethe & ÖSD A1 timings' : 'Offizielle A1-Prüfungszeiten'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {(Object.keys(EXAM_MODULES) as ExamModuleType[]).map((modKey) => {
              const info = EXAM_MODULES[modKey];
              const isSelected = selectedModule === modKey;
              const setCount = modKey === 'OSD_SPRECHEN' ? osdExamSets.length : examSets.length;
              return (
                <button
                  key={modKey}
                  onClick={() => selectModule(modKey)}
                  className={`flex flex-col items-center justify-center rounded-xl p-3.5 text-center transition-all ${
                    isSelected
                      ? 'bg-blue-900 text-white shadow-md ring-2 ring-amber-400'
                      : 'border border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <span className="text-sm font-bold">
                    {lang === 'en' ? info.displayName : info.germanName}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] ${
                      isSelected ? 'text-amber-300 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {setCount} {lang === 'en' ? 'Sets' : 'Sätze'} &bull; {info.defaultDurationMinutes} Min. &bull; {info.maxPoints} P.
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Module Batch Download Banner */}
        <section className="mt-3.5 rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-amber-500/15 via-blue-900/10 to-indigo-950/20 p-4 sm:p-5 shadow-sm dark:border-amber-500/60 dark:bg-amber-950/20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase text-slate-950 tracking-wider">
                  {lang === 'en' ? 'MODULE BATCH EXPORT' : 'MODUL-GESAMTAUSGABE'}
                </span>
                <h4 className="text-sm font-bold text-slate-950 dark:text-white sm:text-base">
                  {lang === 'en'
                    ? `Download All ${activeCount} ${activeModLabel} Sets & Answers`
                    : `Alle ${activeCount} ${activeModLabel}-Prüfungen & Musterlösungen herunterladen`}
                </h4>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? `Download all ${activeCount} ${activeModLabel} practice exams with task cards and official model dialogues in DOCX, PDF, or ZIP format.`
                  : `Laden Sie alle ${activeCount} ${activeModLabel}-Prüfungssätze inklusive Aufgabenkarten und Musterdialogen im Word-, PDF- oder ZIP-Format herunter.`}
              </p>
            </div>

            {/* Batch Export Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {selectedModule === 'OSD_SPRECHEN' && (
                <button
                  onClick={() => navigateTo('OSD_SPRECHEN')}
                  className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-amber-300 shadow-xs hover:bg-slate-800 transition"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Open ÖSD Hub' : 'ÖSD-Bereich öffnen'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                onClick={() => downloadBatchDocx(selectedModule, activeSets)}
                className="flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-800 transition"
                title={`Alle ${activeCount} Prüfungen in einem Word-Dokument (.doc)`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>DOCX (Alle {activeCount})</span>
              </button>

              <button
                onClick={() => downloadBatchPdf(selectedModule, activeSets)}
                className="flex items-center gap-1.5 rounded-xl bg-red-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-red-800 transition"
                title="Druckfertiges A4 PDF mit Seitenumbrüchen"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>PDF (Alle {activeCount})</span>
              </button>

              <button
                onClick={() => downloadBatchZip(selectedModule, activeSets)}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 shadow-xs hover:bg-amber-400 transition"
                title={`ZIP-Archiv mit PDF-Dateien (Alle ${activeCount} Prüfungen & Musterlösungen)`}
              >
                <Archive className="h-3.5 w-3.5" />
                <span>ZIP (Nur PDF)</span>
              </button>

              <button
                onClick={() => setBatchModalModule(selectedModule)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
                title="Optionen, Teilauswahl und A4 Layout-Vorschau öffnen"
              >
                <Eye className="h-3.5 w-3.5 text-purple-600" />
                <span>{lang === 'en' ? 'Preview & Options' : 'Optionen & Vorschau'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Quick Stats Bar */}
        <section className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-center">
            <span className="block text-lg font-black text-blue-900 dark:text-blue-400">
              {activeCount}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Available Sets' : 'Verfügbare Sätze'}
            </span>
          </div>
          <div className="border-x border-slate-200 text-center dark:border-slate-800">
            <span className="block text-lg font-black text-amber-600 dark:text-amber-400">
              {completedCount}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Completed' : 'Abgeschlossen'}
            </span>
          </div>
          <div className="text-center">
            <span className="block text-lg font-black text-emerald-600 dark:text-emerald-400">
              {completedCount > 0 ? `${avgScore}%` : '—'}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Average Score' : 'Durchschnitt'}
            </span>
          </div>
        </section>

        {/* Search Bar & View Mode Toggle */}
        <section className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={AppStrings.searchPlaceholder(lang)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:border-blue-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap text-xs font-semibold text-slate-500 dark:text-slate-400">
              {AppStrings.dashboardCountLabel(filteredSets.length, lang)}
            </span>

            {/* View Mode Toggle: Grid (Default) vs List */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  viewMode === 'grid'
                    ? 'bg-white text-blue-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="Rasteransicht (Grid view)"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === 'en' ? 'Grid' : 'Raster'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  viewMode === 'list'
                    ? 'bg-white text-blue-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="Listenansicht (List view)"
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === 'en' ? 'List' : 'Liste'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3 Exam Sets arranged in Grid view (default) */}
        <section
          className={`mt-4 ${
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
              : 'space-y-4'
          }`}
        >
          {filteredSets.map((exam) => (
            <div
              key={exam.serialNumber}
              className={`group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 overflow-hidden flex flex-col justify-between ${
                viewMode === 'grid' ? 'h-full' : ''
              }`}
            >
              <div>
                {/* Official Title ON TOP OF EVERY EXAM */}
                <div className="flex items-center justify-between border-b border-blue-900/30 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 px-4 py-2.5 text-white rounded-t-xl -mx-5 -mt-5 mb-4 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950 shadow-xs">
                      A1 PRÜFUNG
                    </span>
                    <span className="font-mono text-xs font-bold text-amber-400">
                      {exam.serialNumber}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-300">
                    {exam.examBoard}
                  </span>
                </div>

                {/* Exam Header: Serial Badge, Examination Seal Pill, Durations */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-blue-950 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400 tracking-wider">
                      {exam.serialNumber}
                    </span>
                    <span className="flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <ShieldCheck className="h-3 w-3 text-blue-700 dark:text-blue-400" />
                      <span>Zertifikat A1</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {selectedModule === 'OSD_SPRECHEN' ? 'ÖSD Sprechen' : 'Goethe Sprechen'} (
                      {EXAM_MODULES[selectedModule].defaultDurationMinutes}m)
                    </span>
                    <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      100 P.
                    </span>
                  </div>
                </div>

                {/* Title & Theme */}
                <div className="mt-3">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white transition group-hover:text-blue-700 dark:group-hover:text-blue-400 line-clamp-1">
                    {exam.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[2.4rem]">
                    <strong className="font-semibold text-blue-900 dark:text-blue-400">
                      {lang === 'en' ? 'Thematic Focus: ' : 'Themenschwerpunkt: '}
                    </strong>
                    {exam.theme}
                  </p>
                  {/* Module badges row */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10.5px] text-slate-500 dark:text-slate-400">
                    <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-800 tabular-nums">
                      {selectedModule === 'OSD_SPRECHEN' ? 'ÖSD Sprechen' : 'Goethe Sprechen'} (15m &middot;{' '}
                      {exam.sprechenTeile.length} Teile)
                    </span>
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                      CEFR A1
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                {/* Primary Exam Actions */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => startExam(exam, selectedModule)}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-blue-900 px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{AppStrings.startExamBtn(lang)}</span>
                  </button>
                  <button
                    onClick={() => {
                      setAnswerKeySerial(exam.serialNumber);
                      setAnswerKeyModule(selectedModule);
                      navigateTo('ANSWER_KEY');
                    }}
                    className="flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title={AppStrings.viewSolutionsBtn(lang)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{AppStrings.viewSolutionsBtn(lang)}</span>
                  </button>
                  <button
                    onClick={() => {
                      selectExam(exam);
                      navigateTo('EXAM_EDITOR');
                    }}
                    className="flex items-center gap-1 rounded-xl border border-amber-300/80 bg-amber-50/70 px-2.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                    title="Diesen Prüfungssatz im Editor bearbeiten"
                  >
                    <FileEdit className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                    <span>Editor</span>
                  </button>
                </div>

                {/* Direct Download & Preview Options */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => {
                      downloadDirectPdf(exam, selectedModule);
                      handleOpenDownload(exam, selectedModule, 'OPTIONS');
                    }}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50/70 px-2 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
                    title="A4 PDF herunterladen"
                  >
                    <Printer className="h-3.5 w-3.5 text-red-600" />
                    <span>PDF</span>
                  </button>
                  <button
                    onClick={() => {
                      downloadDocx(exam, selectedModule);
                      handleOpenDownload(exam, selectedModule, 'OPTIONS');
                    }}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-blue-200 bg-blue-50/70 px-2 py-1.5 text-xs font-bold text-blue-800 transition hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-300"
                    title="Word DOCX herunterladen"
                  >
                    <FileText className="h-3.5 w-3.5 text-blue-700" />
                    <span>DOCX</span>
                  </button>
                  <button
                    onClick={() => handleOpenDownload(exam, selectedModule, 'PREVIEW')}
                    className="flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-2 py-1.5 text-xs font-bold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300"
                    title="Amtliche A4 Prüfungsvorschau öffnen"
                  >
                    <Eye className="h-3.5 w-3.5 text-purple-700 dark:text-purple-400" />
                    <span>{lang === 'en' ? 'Preview' : 'Vorschau'}</span>
                  </button>
                  <button
                    onClick={() => handleOpenDownload(exam, 'FULL_BOOKLET', 'OPTIONS')}
                    className="flex items-center gap-1 rounded-lg bg-amber-500/15 border border-amber-400/50 px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-500/25 dark:bg-amber-950/50 dark:text-amber-300"
                    title="Komplettes A1 Prüfungsheft herunterladen"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="hidden sm:inline">{lang === 'en' ? 'Booklet' : 'Heft'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Download Dialog Modal */}
      {downloadModalExam && (
        <DownloadExamDialog
          examSet={downloadModalExam}
          initialScope={dialogInitialScope}
          initialTab={dialogInitialTab}
          isOpen={!!downloadModalExam}
          onClose={() => setDownloadModalExam(null)}
        />
      )}

      {/* Batch Module Download Dialog Modal */}
      {batchModalModule && (
        <BatchModuleDownloadDialog
          initialModule={batchModalModule}
          isOpen={!!batchModalModule}
          onClose={() => setBatchModalModule(null)}
        />
      )}
    </div>
  );
};
