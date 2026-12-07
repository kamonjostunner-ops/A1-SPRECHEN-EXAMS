import React, { useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';

export const FormatReplicationScreen: React.FC = () => {
  const {
    rawFormatInput,
    setRawFormatInput,
    replicationOutput,
    isReplicating,
    startFormatReplication,
    settings,
  } = useExam();
  const lang = settings.appLanguage;
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    if (!replicationOutput) return;
    navigator.clipboard.writeText(replicationOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.replicatorTitle(lang)}
        subtitle={AppStrings.replicatorSubtitle(lang)}
        showBack
      />
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        {/* Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 p-5 text-white shadow-lg">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-6 w-6 text-amber-400 shrink-0" />
            <h3 className="text-base font-bold sm:text-lg">
              {AppStrings.replicatorBannerTitle(lang)}
            </h3>
          </div>
          <p className="mt-2 text-xs text-blue-200 leading-relaxed">
            {AppStrings.replicatorBannerDesc(lang)}
          </p>
        </div>

        {/* Quick Template Buttons */}
        <div className="mt-4">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            {AppStrings.quickTemplateLabel(lang)}
          </label>
          <div className="mt-2 flex gap-2">
            <button
              onClick={() =>
                setRawFormatInput(`Goethe-Zertifikat A1 (Start Deutsch 1) - Sprechen Format:\nTeil 1: Sich vorstellen (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby) + Buchstabieren & Zahlen.\nTeil 2: Um Informationen bitten und Informationen geben (Wortkarten zum Alltag).\nTeil 3: Bitten formulieren und darauf reagieren (Bildkarten).\nBearbeitungszeit: ca. 15 Minuten.`)
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Goethe A1 Sprechen Sample
            </button>
            <button
              onClick={() =>
                setRawFormatInput(`ÖSD Zertifikat A1 - Sprechen Format:\nAufgabe 1: Kontaktaufnahme & Sich vorstellen.\nAufgabe 2: Gespräch anhand von Themen- und Wortkarten.\nAufgabe 3: Höfliche Bitten formulieren und reagieren.\nBearbeitungszeit: ca. 15 Minuten (Paarprüfung).`)
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              ÖSD A1 Sprechen Sample
            </button>
          </div>
        </div>

        {/* Text Area */}
        <div className="mt-4">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            {AppStrings.pasteExampleLabel(lang)}
          </label>
          <textarea
            value={rawFormatInput}
            onChange={(e) => setRawFormatInput(e.target.value)}
            placeholder="Paste German A1 speaking exam tasks or topic cards here..."
            rows={6}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-900 shadow-xs focus:border-blue-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        {/* Replicate Button */}
        <div className="mt-4">
          <button
            onClick={startFormatReplication}
            disabled={!rawFormatInput.trim() || isReplicating}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-400 disabled:opacity-50"
          >
            {isReplicating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{AppStrings.replicatingProgress(lang)}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 fill-current" />
                <span>{AppStrings.replicateBtn(lang)}</span>
              </>
            )}
          </button>
        </div>

        {/* Output Area */}
        {replicationOutput && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="text-sm font-bold text-blue-900 dark:text-blue-300">
                {AppStrings.replicatedExamTitle(lang)}
              </span>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-green-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-4 rounded-lg bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-line dark:bg-slate-950 dark:text-slate-200">
              {replicationOutput}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
