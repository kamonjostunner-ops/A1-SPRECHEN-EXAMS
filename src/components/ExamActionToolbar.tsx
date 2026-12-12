import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  FileEdit,
  FileText,
  Loader2,
  Play,
  Printer,
} from 'lucide-react';
import { AppStrings } from '../data/appStrings';
import { ExamSet, isA2ExamSet } from '../types/exam';

interface ExamActionToolbarProps {
  exam: ExamSet;
  lang: 'en' | 'de';
  busyKey?: string | null;
  onStartExam: (e: React.MouseEvent) => void;
  onViewSolutions: (e: React.MouseEvent) => void;
  onOpenEditor: (e: React.MouseEvent) => void;
  onDownloadPdf: (e: React.MouseEvent) => void;
  onDownloadDocx: (e: React.MouseEvent) => void;
  onOpenPreview: (e: React.MouseEvent) => void;
  onOpenBooklet: (e: React.MouseEvent) => void;
  solutionsLabel?: string;
  pdfTitle?: string;
  docxTitle?: string;
  previewTitle?: string;
  bookletTitle?: string;
  className?: string;
}

export const ExamActionToolbar: React.FC<ExamActionToolbarProps> = ({
  exam,
  lang,
  busyKey = null,
  onStartExam,
  onViewSolutions,
  onOpenEditor,
  onDownloadPdf,
  onDownloadDocx,
  onOpenPreview,
  onOpenBooklet,
  solutionsLabel,
  pdfTitle,
  docxTitle,
  previewTitle,
  bookletTitle,
  className = 'mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5',
}) => {
  const examIsA2 = isA2ExamSet(exam);
  const isPdfBusy = busyKey === `${exam.serialNumber}_PDF`;
  const isDocxBusy = busyKey === `${exam.serialNumber}_DOCX`;
  const isAnyBusy = busyKey !== null && busyKey !== undefined;

  return (
    <div className={className}>
      {/* Row 1: Primary Exam Actions */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onStartExam}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-blue-900 px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800 whitespace-nowrap"
        >
          <Play className="h-3.5 w-3.5 fill-current shrink-0" />
          <span>{AppStrings.startExamBtn(lang)}</span>
        </button>

        <button
          type="button"
          onClick={onViewSolutions}
          className="flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
          title={solutionsLabel || AppStrings.viewSolutionsBtn(lang)}
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>{solutionsLabel || AppStrings.viewSolutionsBtn(lang)}</span>
        </button>

        <button
          type="button"
          onClick={onOpenEditor}
          className="flex items-center gap-1 rounded-xl border border-amber-300/80 bg-amber-50/70 px-2.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 whitespace-nowrap"
          title={
            lang === 'en'
              ? 'Edit this exam set in the Editor'
              : 'Diesen Prüfungssatz im Editor bearbeiten'
          }
        >
          <FileEdit className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>Editor</span>
        </button>
      </div>

      {/* Row 2: Direct Download & Preview Options */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={isAnyBusy}
          onClick={onDownloadPdf}
          className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50/70 px-2 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300 whitespace-nowrap"
          title={
            pdfTitle ||
            (lang === 'en'
              ? 'Download A4 PDF including official solutions'
              : 'A4 PDF inklusive Musterlösungen herunterladen')
          }
        >
          {isPdfBusy ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-red-600 shrink-0" />
          ) : (
            <Printer className="h-3.5 w-3.5 text-red-600 shrink-0" />
          )}
          <span>PDF</span>
        </button>

        <button
          type="button"
          disabled={isAnyBusy}
          onClick={onDownloadDocx}
          className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-blue-200 bg-blue-50/70 px-2 py-1.5 text-xs font-bold text-blue-800 transition hover:bg-blue-100 disabled:opacity-60 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-300 whitespace-nowrap"
          title={
            docxTitle ||
            (lang === 'en'
              ? 'Download Word DOCX including official solutions'
              : 'Word DOCX inklusive Musterlösungen herunterladen')
          }
        >
          {isDocxBusy ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-700 shrink-0" />
          ) : (
            <FileText className="h-3.5 w-3.5 text-blue-700 shrink-0" />
          )}
          <span>DOCX</span>
        </button>

        <button
          type="button"
          onClick={onOpenPreview}
          className="flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-2 py-1.5 text-xs font-bold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300 whitespace-nowrap"
          title={
            previewTitle ||
            (lang === 'en'
              ? 'Open official A4 exam preview'
              : 'Amtliche A4 Prüfungsvorschau öffnen')
          }
        >
          <Eye className="h-3.5 w-3.5 text-purple-700 dark:text-purple-400 shrink-0" />
          <span>{lang === 'en' ? 'Preview' : 'Vorschau'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenBooklet}
          className="flex items-center gap-1 rounded-lg bg-amber-500/15 border border-amber-400/50 px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-500/25 dark:bg-amber-950/50 dark:text-amber-300 whitespace-nowrap"
          title={
            bookletTitle ||
            (lang === 'en'
              ? `Download complete ${examIsA2 ? 'A2' : 'A1'} exam booklet & solutions`
              : `Komplettes ${examIsA2 ? 'A2' : 'A1'} Prüfungsheft herunterladen`)
          }
          aria-label={lang === 'en' ? 'Booklet' : 'Heft'}
        >
          <BookOpen className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="hidden sm:inline">{lang === 'en' ? 'Booklet' : 'Heft'}</span>
        </button>
      </div>
    </div>
  );
};
