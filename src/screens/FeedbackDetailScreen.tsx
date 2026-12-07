import React, { useState } from 'react';
import {
  Download,
  FileText,
  Lightbulb,
  Printer,
} from 'lucide-react';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';

export const FeedbackDetailScreen: React.FC = () => {
  const {
    latestEvaluation,
    selectedExam,
    selectedModule,
    navigateTo,
    setAnswerKeySerial,
    setAnswerKeyModule,
    downloadPdf,
    downloadDocx,
    settings,
  } = useExam();
  const lang = settings.appLanguage;
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  if (!latestEvaluation) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 dark:text-slate-100">
        <TopNavBar showBack />
        <div className="flex h-96 items-center justify-center p-6 text-center text-sm text-slate-500">
          {lang === 'en' ? 'No evaluation data available.' : 'Keine Auswertung vorhanden.'}
        </div>
      </div>
    );
  }

  const isPassed = latestEvaluation.percentage >= 60;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.resultTitle(lang)}
        subtitle={`${selectedExam.serialNumber} • ${selectedModule}`}
        showBack
      />
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        {/* Certificate / Score Banner */}
        <div
          className={`rounded-2xl p-6 text-white shadow-xl ${
            isPassed
              ? 'bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950'
              : 'bg-gradient-to-r from-red-900 to-rose-950'
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <span
              className={`rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${
                isPassed ? 'bg-amber-400 text-slate-950' : 'bg-white text-red-700'
              }`}
            >
              {latestEvaluation.cefrGrade}
            </span>
            <div className="mt-4 text-4xl font-black sm:text-5xl">
              {latestEvaluation.score} / {latestEvaluation.maxScore}
            </div>
            <p className="mt-1 text-xs font-medium text-slate-200">
              {AppStrings.passingMarkNote(latestEvaluation.percentage, lang)}
            </p>
            <div className="mt-4 w-full rounded-xl bg-black/25 p-4 text-left text-xs leading-relaxed text-slate-200 sm:text-sm">
              {latestEvaluation.overallComment}
            </div>
          </div>
        </div>

        {/* Criteria Breakdown */}
        {latestEvaluation.criterionFeedback.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {AppStrings.criteriaBreakdownTitle(lang)}
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {latestEvaluation.criterionFeedback.map((crit, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-900 dark:text-blue-300">
                      {crit.name}
                    </span>
                    {crit.score && (
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                        {crit.score}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {crit.commentary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Analysis & Corrections */}
        {latestEvaluation.errorCorrections.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-600">
              {AppStrings.errorAnalysisTitle(lang)}
            </h4>
            <div className="space-y-3">
              {latestEvaluation.errorCorrections.map((err, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  {/* Faulty Text */}
                  <div className="rounded-lg bg-red-50 p-2.5 text-xs text-red-900 dark:bg-red-950/40 dark:text-red-300">
                    <span className="mr-2 font-bold text-red-700">✗</span>
                    <span>{err.originalText}</span>
                  </div>
                  {/* Corrected Text */}
                  <div className="mt-2 rounded-lg bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <span className="mr-2 font-bold text-emerald-700">✓</span>
                    <span>{err.correctedText}</span>
                  </div>
                  {/* Grammar explanation */}
                  {err.explanation && (
                    <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <strong>{AppStrings.ruleLabel(lang)} </strong>
                      {err.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips for A1 Exam */}
        {latestEvaluation.suggestionsForImprovement.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600">
              {AppStrings.tipsTitle(lang)}
            </h4>
            <div className="space-y-2">
              {latestEvaluation.suggestionsForImprovement.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-950/50 dark:bg-amber-950/20"
                >
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                  <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          <button
            onClick={() => {
              setAnswerKeySerial(selectedExam.serialNumber);
              setAnswerKeyModule(selectedModule);
              navigateTo('ANSWER_KEY');
            }}
            className="flex-1 rounded-xl border border-slate-300 bg-white py-3 text-center text-xs font-bold text-slate-800 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {AppStrings.viewSolutionsBtn(lang)}
          </button>
          <button
            onClick={() => {
              downloadPdf(selectedExam, selectedModule);
              setShowDownloadModal(true);
            }}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            <Printer className="h-4 w-4 text-red-600" />
            <span>A4 PDF</span>
          </button>
          <button
            onClick={() => {
              downloadDocx(selectedExam, selectedModule);
              setShowDownloadModal(true);
            }}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-300 bg-blue-50 px-4 py-3 text-xs font-bold text-blue-800 transition hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
          >
            <FileText className="h-4 w-4 text-blue-700" />
            <span>DOCX</span>
          </button>
          <button
            onClick={() => setShowDownloadModal(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-blue-800"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'en' ? 'Download Options' : 'Export-Optionen'}</span>
          </button>
        </div>
      </main>

      {showDownloadModal && (
        <DownloadExamDialog
          examSet={selectedExam}
          initialScope={selectedModule}
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
        />
      )}
    </div>
  );
};
