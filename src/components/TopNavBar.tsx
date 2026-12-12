import React, { useState } from 'react';
import { Archive, ArrowLeft, Home, Sparkles } from 'lucide-react';
import { BatchModuleDownloadDialog } from './BatchModuleDownloadDialog';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';

interface TopNavBarProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ title, subtitle, showBack = false }) => {
  const { currentScreen, navigateTo, settings, setLanguage, selectedModule } = useExam();
  const [showBatchModal, setShowBatchModal] = useState(false);
  const lang = settings.appLanguage;
  const displayTitle = title || AppStrings.appTitle(lang);
  const displaySubtitle = subtitle || AppStrings.appSubtitle(lang);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md">
      {/* German flag 3-stripe bar */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/3 bg-black" />
        <div className="w-1/3 bg-red-600" />
        <div className="w-1/3 bg-amber-500" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Left: Home / Back button + Title */}
        <div className="flex items-center gap-3">
          {showBack || currentScreen !== 'DASHBOARD' ? (
            <button
              onClick={() => navigateTo('DASHBOARD')}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white"
              title={lang === 'en' ? 'Back' : 'Zurück'}
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Back' : 'Zurück'}</span>
            </button>
          ) : (
            <button
              onClick={() => navigateTo('DASHBOARD')}
              className="flex items-center gap-2 rounded-lg bg-blue-900/60 p-1.5 text-amber-400 transition hover:bg-blue-800"
              title={AppStrings.navHome(lang)}
            >
              <Home className="h-5 w-5" />
            </button>
          )}

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white sm:text-lg">{displayTitle}</h1>
              <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-950">
                {selectedModule === 'OSD_A2_SPRECHEN' ? 'A2 CEFR' : 'A1 CEFR'}
              </span>
            </div>
            {displaySubtitle && (
              <p className="line-clamp-1 text-xs text-slate-300">{displaySubtitle}</p>
            )}
          </div>
        </div>

        {/* Right Action: AI Generator, Batch Export Button & Dual Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => navigateTo('FORMAT_REPLICATION')}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition shadow-xs ${
              currentScreen === 'FORMAT_REPLICATION'
                ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                : 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950'
            }`}
            title={
              lang === 'en'
                ? 'AI Exam Generator Engine (Create New Exam Sets & Photos)'
                : 'KI-Prüfungsgenerator (Neue Sätze & Fotos erstellen)'
            }
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {lang === 'en' ? 'AI Generator' : 'KI-Generator'}
            </span>
          </button>

          <button
            onClick={() => setShowBatchModal(true)}
            className="flex items-center gap-1.5 rounded-lg border border-amber-500/70 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition shadow-xs"
            title={lang === 'en' ? 'Batch Download Module Exams (PDF / DOCX)' : 'Stapel-Download Modulprüfungen (PDF / DOCX)'}
          >
            <Archive className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{lang === 'en' ? 'Batch Export' : 'Stapel-Export'}</span>
          </button>

          <div className="flex items-center rounded-full border border-amber-500/80 bg-slate-950 p-0.5 text-xs font-bold">
            <button
              onClick={() => setLanguage('en')}
              className={`rounded-full px-2.5 py-0.5 transition ${
                lang === 'en'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('de')}
              className={`rounded-full px-2.5 py-0.5 transition ${
                lang === 'de'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              DE
            </button>
          </div>
        </div>
      </div>

      {showBatchModal && (
        <BatchModuleDownloadDialog
          initialModule={selectedModule}
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </header>
  );
};
