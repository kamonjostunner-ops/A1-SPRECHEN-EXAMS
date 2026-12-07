import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  FileEdit,
  MessageSquare,
  Settings,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';

export const BottomNavBar: React.FC = () => {
  const { currentScreen, navigateTo, settings } = useExam();
  const lang = settings.appLanguage;

  const navItems = [
    {
      id: 'DASHBOARD' as const,
      label: AppStrings.navHome(lang),
      icon: BookOpen,
      highlight: false,
    },
    {
      id: 'EXAM_EDITOR' as const,
      label: 'EDITOR',
      icon: FileEdit,
      highlight: false,
    },
    {
      id: 'OSD_SPRECHEN' as const,
      label: AppStrings.navOsdSprechen(lang),
      icon: MessageSquare,
      highlight: false,
    },
    {
      id: 'ANSWER_KEY' as const,
      label: AppStrings.navSolutions(lang),
      icon: CheckCircle2,
      highlight: false,
    },
    {
      id: 'DOWNLOAD' as const,
      label: AppStrings.navDownload(lang),
      icon: Download,
      highlight: true,
    },
    {
      id: 'SETTINGS' as const,
      label: AppStrings.navSettings(lang),
      icon: Settings,
      highlight: false,
    },
  ];

  return (
    <nav
      aria-label="Hauptnavigation Unten"
      className="fixed bottom-0 left-0 right-0 z-40 select-none border-t border-slate-800/90 bg-slate-950/95 text-white backdrop-blur-md shadow-2xl transition-all"
    >
      {/* German national tricolor accent bar */}
      <div className="flex h-[2px] w-full">
        <div className="w-1/3 bg-black" />
        <div className="w-1/3 bg-red-600" />
        <div className="w-1/3 bg-amber-500" />
      </div>

      <div className="mx-auto flex max-w-4xl items-center justify-around px-1 py-1.5 sm:px-4">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`group relative flex flex-1 min-w-0 flex-col items-center justify-center rounded-xl py-1.5 px-1 transition-all duration-150 ${
                isActive
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span className="absolute inset-x-1 sm:inset-x-2 inset-y-0.5 -z-10 rounded-lg bg-blue-950/80 ring-1 ring-amber-500/30" />
              )}

              <div className="relative">
                <Icon
                  className={`h-5 w-5 transition-transform group-hover:scale-105 ${
                    isActive
                      ? 'text-amber-400 scale-105 stroke-[2.4]'
                      : item.highlight
                      ? 'text-amber-300/90 stroke-[2]'
                      : 'stroke-[1.8]'
                  }`}
                />
              </div>

              <span
                className={`mt-1 max-w-full truncate text-[9px] sm:text-[11px] tracking-tight ${
                  isActive ? 'font-bold text-amber-400' : 'font-medium'
                } ${item.highlight ? 'tracking-wider font-extrabold' : ''}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
