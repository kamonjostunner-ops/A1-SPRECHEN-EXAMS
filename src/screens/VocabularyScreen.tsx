import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  Volume2,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { ALL_VOCAB_WORDS, VOCAB_TOPICS } from '../data/vocabulary';

export const VocabularyScreen: React.FC = () => {
  const { playAudio, settings, navigateTo } = useExam();
  const lang = settings.appLanguage;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicNumber, setSelectedTopicNumber] = useState<number | null>(null);

  const filteredWords = useMemo(() => {
    return ALL_VOCAB_WORDS.filter((word) => {
      const matchesTopic =
        selectedTopicNumber === null || word.topicNumber === selectedTopicNumber;
      if (!matchesTopic) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        word.germanWord.toLowerCase().includes(q) ||
        word.englishMeaning.toLowerCase().includes(q) ||
        word.exampleGerman.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedTopicNumber]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950 dark:text-slate-100">
      {/* Streamlined low-profile header */}
      <div className="border-b border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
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
                {AppStrings.vocabularyTitle(lang)}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {AppStrings.vocabularySubtitle(lang)}
              </p>
            </div>
          </div>
          <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            A1 Wortschatz
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
        {/* Search & Topic Filter */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Wort suchen / Search vocabulary..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:border-blue-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
            />
          </div>
          <select
            value={selectedTopicNumber ?? ''}
            onChange={(e) =>
              setSelectedTopicNumber(e.target.value ? Number(e.target.value) : null)
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="">Alle 15 Themen / All Topics</option>
            {VOCAB_TOPICS.map((topic, i) => (
              <option key={i} value={i + 1}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        {/* Word count count badge */}
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            {filteredWords.length} {lang === 'en' ? 'words found' : 'Wörter gefunden'}
          </span>
        </div>

        {/* Vocabulary Cards Grid */}
        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          {filteredWords.map((word) => (
            <div
              key={word.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-blue-900 dark:text-blue-300 sm:text-base">
                      {word.germanWord}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {word.wordType}
                    </span>
                  </div>
                  <span className="mt-0.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
                    {word.englishMeaning}
                  </span>
                </div>
                <button
                  onClick={() => playAudio(`word_${word.id}`, word.germanWord)}
                  className="rounded-lg p-1.5 text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
                  title="Aussprache anhören"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              {/* Example sentence */}
              <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs dark:border-slate-800/80 dark:bg-slate-950">
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  {word.exampleGerman}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 italic dark:text-slate-400">
                  {word.exampleEnglish}
                </p>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400">
                <span>{word.topicName}</span>
                <span>{word.subtopicName}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
