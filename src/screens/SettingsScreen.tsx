import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle,
  Database,
  FileEdit,
  FileText,
  Languages,
  MessageSquare,
  Moon,
  Palette,
  RotateCcw,
  Sparkles,
  Sun,
  Tv,
  Type,
} from 'lucide-react';
import { TopNavBar } from '../components/TopNavBar';
import { ServiceWorkerAgentsSection } from '../components/ServiceWorkerAgentsSection';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { AppColorTheme, AppLanguage, ThemeMode } from '../types/exam';

const COLOR_THEMES: {
  id: AppColorTheme;
  nameEn: string;
  nameDe: string;
  descEn: string;
  descDe: string;
  colors: string[];
}[] = [
  {
    id: 'goethe_classic',
    nameEn: 'Academic Classic',
    nameDe: 'Akademisch Klassisch',
    descEn: 'Academic Navy & Imperial Gold',
    descDe: 'Akademisches Marineblau & Kaiserliches Gold',
    colors: ['#1E3A8A', '#D97706', '#DC2626'],
  },
  {
    id: 'emerald_forest',
    nameEn: 'Emerald Forest',
    nameDe: 'Smaragdwald',
    descEn: 'Black Forest Green & Mint',
    descDe: 'Schwarzwaldgrün & frische Minze',
    colors: ['#047857', '#10B981', '#34D399'],
  },
  {
    id: 'burgundy_velvet',
    nameEn: 'Burgundy Velvet',
    nameDe: 'Burgunderrot',
    descEn: 'Bordeaux Crimson & Warm Rose',
    descDe: 'Bordeaux-Karmesin & warmes Rosé',
    colors: ['#991B1B', '#BE123C', '#FB7185'],
  },
  {
    id: 'nordic_teal',
    nameEn: 'Nordic Ocean',
    nameDe: 'Nordisches Meer',
    descEn: 'Deep Baltic Teal & Sky Cyan',
    descDe: 'Ostsee-Tiefblau-Türkis & Zyan',
    colors: ['#0E7490', '#0284C7', '#22D3EE'],
  },
  {
    id: 'royal_amethyst',
    nameEn: 'Royal Amethyst',
    nameDe: 'Königliches Violett',
    descEn: 'Imperial Violet & Purple',
    descDe: 'Kaiserliches Violett & Purpur',
    colors: ['#6D28D9', '#8B5CF6', '#A78BFA'],
  },
];

export const SettingsScreen: React.FC = () => {
  const { settings, updateSettings, setLanguage, osdExamSets, allExamSets, resetAllExamsToDefault, navigateTo } = useExam();
  const lang = settings.appLanguage;
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetToast, setResetToast] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.settingsTitle(lang)}
        subtitle={AppStrings.settingsSubtitle(lang)}
        showBack
      />
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6 space-y-6">
        {/* Section 1: Interface Language */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <Languages className="h-5 w-5" />
            <h3 className="text-sm font-bold sm:text-base">
              {AppStrings.appLanguageSection(lang)}
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {AppStrings.appLanguageDesc(lang)}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { code: 'en', flag: '🇬🇧', label: 'English' },
              { code: 'de', flag: '🇩🇪', label: 'Deutsch' },
            ].map((item) => {
              const isSelected = settings.appLanguage === item.code;
              return (
                <button
                  key={item.code}
                  onClick={() => setLanguage(item.code as AppLanguage)}
                  className={`flex items-center justify-center gap-2.5 rounded-xl border p-3 text-xs font-bold transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-800 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="text-lg">{item.flag}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Display Mode & Color Theme */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <Palette className="h-5 w-5" />
            <h3 className="text-sm font-bold sm:text-base">{AppStrings.themeSection(lang)}</h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {AppStrings.themeDesc(lang)}
          </p>

          {/* Mode Switcher */}
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {AppStrings.displayModeLabel(lang)}
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                { mode: 'day', label: AppStrings.dayMode(lang), icon: Sun },
                { mode: 'dark', label: AppStrings.darkMode(lang), icon: Moon },
                { mode: 'system', label: AppStrings.systemMode(lang), icon: Tv },
              ].map(({ mode, label, icon: Icon }) => {
                const isSelected = settings.themeMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => updateSettings({ themeMode: mode as ThemeMode })}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-800 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Themes Selection */}
          <div className="mt-5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {AppStrings.colorPaletteLabel(lang)}
            </label>
            <div className="mt-2.5 space-y-2.5">
              {COLOR_THEMES.map((theme) => {
                const isSelected = settings.colorTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => updateSettings({ colorTheme: theme.id })}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {theme.colors.map((c, i) => (
                          <span
                            key={i}
                            style={{ backgroundColor: c }}
                            className="h-4 w-4 rounded-full border border-white shadow-xs"
                          />
                        ))}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {lang === 'en' ? theme.nameEn : theme.nameDe}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang === 'en' ? theme.descEn : theme.descDe}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="flex items-center gap-1 rounded-full bg-blue-800 px-2 py-0.5 text-[10px] font-bold text-white">
                        <Check className="h-3 w-3" />
                        <span>{AppStrings.activeThemeBadge(lang)}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Typography & Font Scaling */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <Type className="h-5 w-5" />
            <h3 className="text-sm font-bold sm:text-base">
              {AppStrings.fontSizeSection(lang)}
            </h3>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {AppStrings.chooseFontSize(lang)}
            </label>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {[
                { label: lang === 'en' ? 'Compact' : 'Kompakt', scale: 0.85, pct: '85%' },
                { label: lang === 'en' ? 'Standard' : 'Standard', scale: 1.0, pct: '100%' },
                { label: lang === 'en' ? 'Large' : 'Groß', scale: 1.15, pct: '115%' },
                { label: lang === 'en' ? 'Extra' : 'Sehr groß', scale: 1.3, pct: '130%' },
              ].map(({ label, scale, pct }) => {
                const isSelected = settings.fontSizeScale === scale;
                return (
                  <button
                    key={scale}
                    onClick={() => updateSettings({ fontSizeScale: scale })}
                    className={`flex flex-col items-center justify-center rounded-xl border py-2 text-xs font-bold transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-800 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[10px] ${
                        isSelected ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      {pct}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Family */}
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {AppStrings.fontStyleSection(lang)}
            </label>
            <div className="mt-2 space-y-2">
              {[
                'Default Sans (Modern)',
                'Classic Serif (Exam Book)',
                'Monospace (Official Layout)',
              ].map((font) => (
                <label
                  key={font}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-2.5 text-xs font-medium dark:border-slate-800"
                >
                  <input
                    type="radio"
                    name="fontStyle"
                    checked={settings.fontStyleName === font}
                    onChange={() => updateSettings({ fontStyleName: font })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>{font}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: A4 Print & PDF Margins */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <FileText className="h-5 w-5" />
            <h3 className="text-sm font-bold sm:text-base">{AppStrings.a4Section(lang)}</h3>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {AppStrings.a4Margins(lang)}
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[10, 15, 20].map((margin) => {
                const isSelected = settings.a4MarginMm === margin;
                return (
                  <button
                    key={margin}
                    onClick={() => updateSettings({ a4MarginMm: margin })}
                    className={`rounded-xl border py-2 text-xs font-bold transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-800 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {margin} mm
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {lang === 'en'
                  ? 'Student-Ready Exam Question Papers'
                  : 'Schülergerechte Prüfungsbögen (ohne Lösungen)'}
              </span>
              <p className="text-[11px] text-slate-500">
                {lang === 'en'
                  ? 'Exam question papers are always exported without answers. Official answer keys & rubrics are available separately in Answers & Downloads.'
                  : 'Aufgabenhefte werden stets ohne Lösungen exportiert. Lösungsschlüssel & Bewertung stehen separat unter Antworten & Downloads bereit.'}
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {lang === 'en' ? 'Active' : 'Aktiv'}
            </span>
          </div>
        </section>

        {/* Section 5: Strict Timer */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {AppStrings.strictTimerSwitch(lang)}
              </span>
              <p className="text-[11px] text-slate-500">
                {AppStrings.strictTimerDesc(lang)}
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.strictExamTimer}
              onChange={(e) => updateSettings({ strictExamTimer: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
          </div>
        </section>

        {/* Section 6: Service Worker Agents */}
        <ServiceWorkerAgentsSection />

        {/* Section 7: Exam Data & Editor Management */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <Database className="h-5 w-5" />
            <h3 className="text-sm font-bold sm:text-base">
              {lang === 'en' ? 'Exam Data & Editor Management' : 'Prüfungsdaten & Editor-Verwaltung'}
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'en'
              ? `Currently managing ${allExamSets.length} A1 exam ${allExamSets.length === 1 ? 'set' : 'sets'} (${osdExamSets.length} ÖSD SPRECHEN EXAMS). Use the Editor to customize tasks or reset to official defaults.`
              : `Aktuell ${allExamSets.length === 1 ? 'ist' : 'sind'} ${allExamSets.length} A1-Prüfungssatz (${osdExamSets.length} ÖSD SPRECHEN EXAMS) geladen. Bearbeiten Sie Aufgaben im Editor oder setzen Sie die Sätze auf den Standard zurück.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              onClick={() => navigateTo('EXAM_EDITOR')}
              className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-400"
            >
              <FileEdit className="h-4 w-4" />
              <span>{lang === 'en' ? 'Open Exam Editor' : 'Prüfungs-Editor öffnen'}</span>
            </button>
            <button
              onClick={() => setShowResetModal(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-4 w-4" />
              <span>
                {lang === 'en'
                  ? `Reset All ${allExamSets.length} Exams to Default`
                  : `Alle ${allExamSets.length} Sätze zurücksetzen`}
              </span>
            </button>
          </div>
        </section>

        {/* Section 8: A1 Study Materials & Topic References */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h3 className="text-sm font-bold sm:text-base">
              {lang === 'en' ? 'A1 Study Resources & Topic References' : 'A1 Lernmaterialien & Themenübersicht'}
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'en'
              ? 'Access A1 speaking topic cards with flashcard outlines and core vocabulary topic lists.'
              : 'Greifen Sie auf A1-Sprechen-Themenkarten mit Gliederungen sowie den A1-Kernwortschatz zu.'}
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => navigateTo('SPEAKING_TOPICS')}
              className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-left transition hover:bg-blue-100/80 dark:border-blue-900 dark:bg-blue-950/40"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-blue-950 dark:text-blue-200">
                  {lang === 'en' ? 'A1 Speaking Topic Cards' : 'A1 Mündliche Themenkarten'}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'en' ? 'Structure, Leitpunkte & Flashcards' : 'Gliederungen, Leitpunkte & Notizen'}
                </span>
              </div>
            </button>
            <button
              onClick={() => navigateTo('VOCABULARY')}
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-left transition hover:bg-emerald-100/80 dark:border-emerald-900 dark:bg-emerald-950/40"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-emerald-950 dark:text-emerald-200">
                  {lang === 'en' ? 'A1 Core Vocabulary Catalogue' : 'A1 Kernwortschatz'}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'en' ? 'Examples, collocations & translations' : 'Beispielsätze, Wendungen & Übersetzung'}
                </span>
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* Confirmation Modal for Resetting All Exams */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">
                {lang === 'en'
                  ? `Reset All ${allExamSets.length} Exam Sets?`
                  : `Alle ${allExamSets.length} Prüfungssätze zurücksetzen?`}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'en'
                ? `Reset all ${allExamSets.length} exam sets to official default content? Custom changes will be restored to original ÖSD Zertifikat A1 versions.`
                : `Möchten Sie wirklich alle ${allExamSets.length} Prüfungssätze auf die offiziellen ÖSD A1 Standardtexte zurücksetzen? Alle individuellen Änderungen werden überschrieben.`}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setShowResetModal(false)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {lang === 'en' ? 'Cancel' : 'Abbrechen'}
              </button>
              <button
                onClick={() => {
                  resetAllExamsToDefault();
                  setShowResetModal(false);
                  setResetToast(true);
                  setTimeout(() => setResetToast(false), 4000);
                }}
                className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-red-700"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{lang === 'en' ? 'Yes, Reset All' : 'Ja, alle zurücksetzen'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {resetToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-2xl border border-slate-700 dark:bg-slate-800">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          <span>
            {lang === 'en'
              ? `All ${allExamSets.length} exam sets have been reset to official defaults!`
              : `Alle ${allExamSets.length} Prüfungssätze wurden erfolgreich zurückgesetzt!`}
          </span>
        </div>
      )}
    </div>
  );
};
