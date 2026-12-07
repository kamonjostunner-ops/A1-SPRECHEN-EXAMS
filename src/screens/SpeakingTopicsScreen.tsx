import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Volume2,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { SPEAKING_TOPICS } from '../data/speakingTopics';
import { SpeakingTopic } from '../types/exam';

export const SpeakingTopicsScreen: React.FC = () => {
  const { playAudio, settings, navigateTo } = useExam();
  const lang = settings.appLanguage;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<SpeakingTopic>(SPEAKING_TOPICS[0]);
  const [showEnglish, setShowEnglish] = useState(true);

  const filteredTopics = SPEAKING_TOPICS.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.germanTitle.toLowerCase().includes(q) ||
      t.englishTitle.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950 dark:text-slate-100">
      {/* Streamlined low-profile header without heavy top bar */}
      <div className="border-b border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('DASHBOARD')}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === 'en' ? 'Back' : 'Zurück'}</span>
            </button>
            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {AppStrings.speakingReferenceTitle(lang)}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {AppStrings.speakingReferenceSubtitle(lang)}
              </p>
            </div>
          </div>
          <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            A1 Themenkarten
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column: Topics List */}
          <div className="lg:col-span-1 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Themen suchen / Search topics..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs shadow-xs focus:border-blue-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
              {filteredTopics.map((topic) => {
                const isSelected = selectedTopic.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={`w-full rounded-xl p-3 text-left transition ${
                      isSelected
                        ? 'bg-blue-800 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{topic.germanTitle}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                          isSelected
                            ? 'bg-blue-950 text-amber-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {topic.category}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        isSelected ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {topic.englishTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Topic Detail View */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                    {selectedTopic.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-blue-900 dark:text-blue-300 sm:text-lg">
                    {selectedTopic.germanTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedTopic.englishTitle}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowEnglish((prev) => !prev)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      showEnglish
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950 dark:text-blue-300'
                        : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {showEnglish ? 'Hide English' : 'Show English'}
                  </button>
                  <button
                    onClick={() => {
                      const fullSpeech = `${selectedTopic.introductionDe} ${selectedTopic.structureDe} ${selectedTopic.experienceDe} ${selectedTopic.homeCountryDe} ${selectedTopic.advantagesDe} ${selectedTopic.disadvantagesDe} ${selectedTopic.opinionDe} ${selectedTopic.conclusionDe}`;
                      playAudio(`topic_${selectedTopic.id}`, fullSpeech);
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-blue-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-900"
                    title="Audio anhören"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Audio</span>
                  </button>
                </div>
              </div>

              {/* Structured Sections */}
              <div className="mt-5 space-y-4">
                {[
                  {
                    title: '1. Einleitung (Introduction)',
                    de: selectedTopic.introductionDe,
                    en: selectedTopic.introductionEn,
                  },
                  {
                    title: '2. Struktur der Präsentation (Structure)',
                    de: selectedTopic.structureDe,
                    en: selectedTopic.structureEn,
                  },
                  {
                    title: '3. Eigene Erfahrung (Personal Experience)',
                    de: selectedTopic.experienceDe,
                    en: selectedTopic.experienceEn,
                  },
                  {
                    title: '4. Situation im Heimatland (Home Country)',
                    de: selectedTopic.homeCountryDe,
                    en: selectedTopic.homeCountryEn,
                  },
                  {
                    title: '5. Vor- und Nachteile (Pros & Cons)',
                    de: `${selectedTopic.advantagesDe}\n\n${selectedTopic.disadvantagesDe}`,
                    en: `${selectedTopic.advantagesEn}\n\n${selectedTopic.disadvantagesEn}`,
                  },
                  {
                    title: '6. Eigene Meinung (Personal Opinion)',
                    de: selectedTopic.opinionDe,
                    en: selectedTopic.opinionEn,
                  },
                  {
                    title: '7. Abschluss & Dank (Conclusion)',
                    de: selectedTopic.conclusionDe,
                    en: selectedTopic.conclusionEn,
                  },
                ].map((section, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 dark:border-slate-800/80 dark:bg-slate-950/40"
                  >
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {section.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                      {section.de}
                    </p>
                    {showEnglish && (
                      <p className="mt-2 border-t border-slate-200/60 pt-2 text-[11px] leading-relaxed text-slate-500 italic dark:border-slate-800 dark:text-slate-400 whitespace-pre-line">
                        {section.en}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
