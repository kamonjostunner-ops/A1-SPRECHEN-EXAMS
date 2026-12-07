import React, { useState } from 'react';
import {
  PenLine,
  Printer,
  Save,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  getTeil2TopicLabel,
  SPRECHEN_FOLIEN,
  SPRECHEN_OVERVIEW_ROWS,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import {
  ExamSet,
  ExportScope,
} from '../types/exam';

interface A4LiveExamEditorProps {
  exam: ExamSet;
  onChange: (updatedExam: ExamSet) => void;
  onSave?: () => void;
  isSaved?: boolean;
  onPrintPdf?: (scope: ExportScope) => void;
  lang?: 'de' | 'en';
}

export const A4LiveExamEditor: React.FC<A4LiveExamEditorProps> = ({
  exam,
  onChange,
  onSave,
  isSaved = true,
  onPrintPdf,
  lang = 'de',
}) => {
  const [activeModuleFilter, setActiveModuleFilter] = useState<'ALL' | 'SPRECHEN'>('ALL');
  const [zoomScale, setZoomScale] = useState<number>(0.92);
  const [editModeActive, setEditModeActive] = useState<boolean>(true);
  const [activeEditingField, setActiveEditingField] = useState<string | null>(null);

  const isOsd = exam.serialNumber.startsWith('OSD-');

  // -------------------------------------------------------------
  // MUTATION HELPERS
  // -------------------------------------------------------------
  const updateExamMeta = (field: keyof ExamSet, value: string) => {
    onChange({
      ...exam,
      [field]: value,
    });
  };

  const updateSprechenTeil = (
    teilIndex: number,
    field: string,
    value: any
  ) => {
    const updated = { ...exam };
    const teil = { ...updated.sprechenTeile[teilIndex], [field]: value };
    updated.sprechenTeile[teilIndex] = teil;
    onChange(updated);
  };

  // -------------------------------------------------------------
  // INLINE EDITABLE CONTROLS
  // -------------------------------------------------------------
  const renderInlineInput = (
    val: string,
    onValChange: (next: string) => void,
    fieldId: string,
    options?: {
      placeholder?: string;
      className?: string;
      asTextArea?: boolean;
      rows?: number;
      labelHint?: string;
    }
  ) => {
    const isEditing = activeEditingField === fieldId;
    if (!editModeActive) {
      return (
        <span className={options?.className || ''}>
          {val || options?.placeholder || ''}
        </span>
      );
    }
    if (options?.asTextArea) {
      return (
        <div className="relative group/field inline-block w-full">
          <textarea
            value={val}
            rows={options.rows || 3}
            onFocus={() => setActiveEditingField(fieldId)}
            onBlur={() => setActiveEditingField(null)}
            onChange={(e) => onValChange(e.target.value)}
            placeholder={options.placeholder}
            className={`w-full resize-y rounded transition font-sans leading-relaxed text-inherit bg-transparent p-1 -m-1 focus:bg-amber-50/60 focus:text-slate-950 focus:ring-2 focus:ring-blue-600 focus:outline-hidden ${
              isEditing
                ? 'ring-2 ring-blue-600 bg-amber-50/70'
                : 'hover:ring-1 hover:ring-amber-400 hover:bg-amber-50/20'
            } ${options.className || ''}`}
          />
          <span className="pointer-events-none absolute right-1 top-1 opacity-0 group-hover/field:opacity-100 transition text-[9px] text-blue-700 font-sans font-bold bg-white/90 px-1 py-0.5 rounded shadow-xs border border-blue-200">
            {options.labelHint || 'Klick zum Bearbeiten'}
          </span>
        </div>
      );
    }
    return (
      <span className="relative group/field inline-block max-w-full">
        <input
          type="text"
          value={val}
          onFocus={() => setActiveEditingField(fieldId)}
          onBlur={() => setActiveEditingField(null)}
          onChange={(e) => onValChange(e.target.value)}
          placeholder={options?.placeholder}
          className={`rounded transition font-sans text-inherit bg-transparent px-1.5 py-0.5 -mx-1.5 focus:bg-amber-50/80 focus:text-slate-950 focus:ring-2 focus:ring-blue-600 focus:outline-hidden ${
            isEditing
              ? 'ring-2 ring-blue-600 bg-amber-50/80 text-slate-950'
              : 'hover:ring-1 hover:ring-amber-400 hover:bg-amber-50/20'
          } ${options?.className || ''}`}
        />
        <span className="pointer-events-none absolute -top-5 right-0 opacity-0 group-hover/field:opacity-100 transition text-[9px] text-blue-700 font-sans font-bold bg-white/95 px-1 py-0.5 rounded shadow-xs border border-blue-200 whitespace-nowrap z-20">
          {options?.labelHint || 'Bearbeitbar'}
        </span>
      </span>
    );
  };

  // A4 SUPER-BANNER ON TOP OF EVERY EXAM
  const renderSuperBanner = (moduleTitle: string) => (
    <div className="mb-4 border-2 border-black bg-slate-100 p-2.5 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="bg-black text-amber-300 px-2 py-0.5 text-[11pt] font-black uppercase tracking-widest shadow-xs">
          A1 ZERTIFIKAT PRÜFUNG
        </span>
        <span className="font-mono text-[10pt] font-extrabold text-black">
          {renderInlineInput(
            exam.serialNumber,
            (v) => updateExamMeta('serialNumber', v),
            `meta_serial_${moduleTitle}`,
            { labelHint: 'Seriennummer' }
          )}
        </span>
      </div>
      <div className="text-[9pt] font-bold text-slate-700">
        Goethe-Institut &bull; ÖSD &bull; {moduleTitle}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-200/90 shadow-xl overflow-hidden dark:border-slate-800 dark:bg-slate-950">
      {/* A4 LIVE EDITOR TOOLBAR */}
      <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-slate-900 px-4 py-2.5 text-white shadow-md">
        {/* Left: Section Title & Module Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 mr-2">
            <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-black uppercase tracking-wider text-slate-950">
              A4 LIVE-EDITOR
            </span>
            <span className="text-xs font-semibold text-slate-300 hidden md:inline">
              Direkt im authentischen Prüfungsbogen editieren
            </span>
          </div>
          {/* Module Filter Tabs */}
          <div className="flex items-center rounded-xl bg-slate-800 p-1 text-xs font-semibold">
            {[
              { id: 'ALL' as const, label: 'Titelblatt + Sprechen' },
              { id: 'SPRECHEN' as const, label: 'Nur Sprechen' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModuleFilter(m.id)}
                className={`rounded-lg px-2.5 py-1 transition ${
                  activeModuleFilter === m.id
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Zoom controls, Edit Mode Toggle, Print & Save */}
        <div className="flex items-center gap-2">
          {/* Zoom Buttons */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-xs">
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.max(0.6, Number((z - 0.08).toFixed(2))))}
              className="p-1 hover:text-amber-400 text-slate-300"
              title="Verkleinern"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-11 text-center font-mono text-[11px] font-bold text-amber-300 tabular-nums">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.min(1.4, Number((z + 0.08).toFixed(2))))}
              className="p-1 hover:text-amber-400 text-slate-300"
              title="Vergrößern"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(0.92)}
              className="text-[10px] text-slate-400 hover:text-white ml-1 px-1 border-l border-slate-700 whitespace-nowrap"
              title="Standard Zoom"
            >
              Fit
            </button>
          </div>

          {/* Edit Mode Toggle */}
          <button
            type="button"
            onClick={() => setEditModeActive(!editModeActive)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              editModeActive
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
            title="Zwischen Live-Editierbarkeit und reiner Druckansicht umschalten"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>{editModeActive ? 'Live-Edit aktiv' : 'Druckansicht'}</span>
          </button>

          {/* Print PDF Button */}
          {onPrintPdf && (
            <button
              type="button"
              onClick={() =>
                onPrintPdf(
                  activeModuleFilter === 'ALL'
                    ? 'FULL_BOOKLET'
                    : (activeModuleFilter as ExportScope)
                )
              }
              className="flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-red-700"
              title="A4 PDF drucken / als PDF speichern"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden md:inline">PDF</span>
            </button>
          )}

          {/* Save Button */}
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold shadow-sm transition ${
                !isSaved
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 ring-2 ring-amber-300 animate-pulse'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <Save className="h-3.5 w-3.5" />
              <span>{isSaved ? 'Gespeichert' : 'Speichern'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Info notice bar */}
      <div className="bg-amber-50 border-b border-amber-200/80 px-4 py-1.5 text-xs text-amber-950 dark:bg-amber-950/40 dark:border-amber-900/60 dark:text-amber-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PenLine className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>
            {lang === 'en'
              ? 'Click any text on the A4 paper below to edit it instantly. Changes sync in real-time with the entire exam system.'
              : 'Klicken Sie auf beliebige Texte im A4-Bogen unten, um sie sofort live zu bearbeiten. Änderungen synchronisieren sich in Echtzeit.'}
          </span>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
          A4 Portrait (210 &times; 297 mm)
        </span>
      </div>

      {/* A4 PAPER CANVAS WRAPPER */}
      <div className="overflow-auto p-4 sm:p-8 flex justify-center bg-slate-300/80 dark:bg-slate-950/90 min-h-[800px]">
        <div
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="space-y-12"
        >
          {/* ======================================================= */}
          {/* A4 PAGE 1: MERGED MINIMALISTIC TITELBLATT & ÜBERSICHT   */}
          {/* ======================================================= */}
          <article
            id="a4-page-titelblatt"
            className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[15mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans flex flex-col justify-between"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            <div>
              {/* 4 Corner Optical Registration Squares */}
              <span aria-hidden="true" className="absolute top-2.5 left-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute top-2.5 right-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5 bg-slate-900" />

              {/* 3-Column ÖSD / Goethe Institutional Masthead */}
              <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900">
                <div className="shrink-0">
                  <div className="text-[18pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                    ösd
                  </div>
                  <div className="text-[7.2pt] text-slate-500 mt-0.5 tabular-nums">
                    {SPRECHEN_TIMING.osdCode}
                  </div>
                </div>
                <div className="bg-slate-900 text-white px-5 py-1.5 text-[8.8pt] font-bold tracking-wide text-center">
                  {isOsd
                    ? 'ÖSD Zertifikat A1 · ÖSD SPRECHEN EXAMS'
                    : 'Goethe-Zertifikat A1 / ÖSD A1 · Modul Sprechen'}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10pt] font-black text-slate-900 leading-tight">
                    GOETHE-INSTITUT
                  </div>
                  <div className="text-[7.2pt] font-bold text-teal-600 tracking-wider">
                    ZERTIFIZIERT &middot; CEFR A1
                  </div>
                </div>
              </div>

              <div className="pt-1.5 mb-3 text-[7.8pt] font-bold uppercase tracking-wider text-slate-600">
                TITELBLATT &amp; PRÜFUNGSÜBERSICHT &middot;{' '}
                {renderInlineInput(
                  exam.serialNumber,
                  (v) => updateExamMeta('serialNumber', v),
                  'meta_serial_TITELBLATT',
                  { labelHint: 'Seriennummer' }
                )}
              </div>

              {/* 1. Compact Title Header Block with A1 Seal */}
              <div className="bg-slate-900 text-white px-4 py-3 mb-3.5 flex items-center justify-between gap-4">
                <div>
                  <h1 className="text-[13.5pt] font-black tracking-wide text-white m-0">
                    {isOsd
                      ? 'ÖSD ZERTIFIKAT A1 · SPRECHEN'
                      : 'GOETHE-ZERTIFIKAT A1 / START DEUTSCH 1'}
                  </h1>
                  <div className="text-[8.6pt] font-bold text-amber-400 mt-1">
                    MODUL SPRECHEN (MÜNDLICHER AUSDRUCK) &middot;{' '}
                    <span className="font-mono">{exam.serialNumber}</span> &middot; Thema:{' '}
                    {renderInlineInput(
                      exam.theme,
                      (v) => updateExamMeta('theme', v),
                      'meta_theme_TITELBLATT',
                      { className: 'text-amber-300 font-bold', labelHint: 'Thema' }
                    )}
                  </div>
                </div>
                <div className="border-2 border-amber-400 px-3.5 py-1.5 text-[12pt] font-black text-white shrink-0">
                  A1
                </div>
              </div>

              {/* 2. Compact 3-Row Candidate Details Box */}
              <div className="border-[1.5px] border-slate-900 bg-white mb-3.5">
                <div className="bg-slate-900 text-white px-3 py-1 text-[8pt] font-bold tracking-wide">
                  TEILNEHMERDATEN &middot; BITTE VOR PRÜFUNGSBEGINN IN DRUCKSCHRIFT AUSFÜLLEN:
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-2">
                      Familienname / Nachname:
                    </div>
                    <div className="border-b border-slate-500 h-3.5" />
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-2">
                      Vorname(n):
                    </div>
                    <div className="border-b border-slate-500 h-3.5" />
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1.5">
                      Teilnehmernummer (ID):
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span
                          key={i}
                          className="inline-block w-4 h-4.5 border border-slate-900 bg-white"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1.5">
                      Geburtsdatum (TT.MM.JJJJ):
                    </div>
                    <div className="flex items-center gap-1">
                      {[0, 1].map((i) => (
                        <span key={`gd${i}`} className="inline-block w-4 h-4.5 border border-slate-900 bg-white" />
                      ))}
                      <span className="font-bold text-slate-900 text-xs">.</span>
                      {[0, 1].map((i) => (
                        <span key={`gm${i}`} className="inline-block w-4 h-4.5 border border-slate-900 bg-white" />
                      ))}
                      <span className="font-bold text-slate-900 text-xs">.</span>
                      {[0, 1, 2, 3].map((i) => (
                        <span key={`gy${i}`} className="inline-block w-4 h-4.5 border border-slate-900 bg-white" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-2">
                      Prüfungszentrum / Prüfungsdatum:
                    </div>
                    <div className="border-b border-slate-500 h-3.5" />
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-2">
                      Unterschrift Teilnehmer/-in:
                    </div>
                    <div className="border-b border-slate-500 h-3.5" />
                  </div>
                </div>
              </div>

              {/* 3. Compact 3-Column Timing, Scoring & Aids Strip */}
              <div className="grid grid-cols-3 border-[1.5px] border-slate-900 bg-slate-50 mb-3.5">
                <div className="p-2 border-r border-slate-300">
                  <div className="text-[6.8pt] font-bold uppercase tracking-wider text-slate-500">
                    Arbeitszeit
                  </div>
                  <div className="text-[8.2pt] font-bold text-slate-900 mt-0.5 tabular-nums">
                    {SPRECHEN_TIMING.examDurationLabel} (Teil 1&ndash;3)
                  </div>
                </div>
                <div className="p-2 border-r border-slate-300">
                  <div className="text-[6.8pt] font-bold uppercase tracking-wider text-slate-500">
                    Bewertung &amp; Ziel
                  </div>
                  <div className="text-[8.2pt] font-bold text-slate-900 mt-0.5 tabular-nums">
                    {SPRECHEN_TIMING.totalPoints} Punkte (ab {SPRECHEN_TIMING.passingPoints} P. bestanden)
                  </div>
                </div>
                <div className="p-2">
                  <div className="text-[6.8pt] font-bold uppercase tracking-wider text-slate-500">
                    Hilfsmittel
                  </div>
                  <div className="text-[8.2pt] font-bold text-slate-900 mt-0.5">
                    Keine Hilfsmittel (kein Wörterbuch)
                  </div>
                </div>
              </div>

              {/* 4. Concise Wichtige Prüfungshinweise (3 Bullets) */}
              <div className="border-[1.5px] border-slate-900 bg-white mb-3.5">
                <div className="bg-slate-900 text-white px-3 py-1 text-[8pt] font-bold tracking-wide">
                  WICHTIGE PRÜFUNGSHINWEISE:
                </div>
                <ul className="p-2.5 pl-6 text-[8.2pt] leading-snug text-slate-800 space-y-1 list-disc m-0">
                  <li>
                    <strong>Prüfungsablauf (A1):</strong> Teil 1 (Sich vorstellen &amp; Buchstabieren), Teil 2 (Informationen erfragen &amp; geben) und Teil 3 (Bitten formulieren &amp; reagieren).
                  </li>
                  <li>
                    <strong>Vortragsweise:</strong> Sprechen Sie direkt, freundlich und in einfachen, klaren A1-Sätzen mit Ihrem Partner / Ihrer Partnerin.
                  </li>
                  <li>
                    <strong>Reglement:</strong> Wörterbücher, Mobiltelefone, Smartwatches und sonstige Hilfsmittel sind nicht gestattet.
                  </li>
                </ul>
              </div>

              {/* 5. Compact Prüfungsübersicht Table */}
              <div className="border border-slate-300 bg-slate-50 p-2.5 mb-3.5">
                <div className="text-[7.8pt] font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                  ÜBERSICHT DER SPRECHTEILE (A1):
                </div>
                <table className="w-full border-collapse text-[7.8pt]">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 text-left text-slate-900">
                      <th className="py-1 px-2 font-bold">Teil</th>
                      <th className="py-1 px-2 font-bold">Aufgabenformat</th>
                      <th className="py-1 px-2 font-bold">Durchführung</th>
                      <th className="py-1 px-2 font-bold">Dauer</th>
                      <th className="py-1 px-2 font-bold text-right">Punkte</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPRECHEN_OVERVIEW_ROWS.map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-200 last:border-b-0">
                        <td className="py-1 px-2 font-bold text-slate-900">{row.part}</td>
                        <td className="py-1 px-2 text-slate-800">{row.taskFormat}</td>
                        <td className="py-1 px-2 text-slate-700">{row.focus}</td>
                        <td className="py-1 px-2 text-slate-700 tabular-nums">{row.duration}</td>
                        <td className="py-1 px-2 font-bold text-slate-900 text-right tabular-nums">{row.maxPoints}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 6. Minimal Bottom Seal Opening Notice */}
              <div className="border-[1.8px] border-slate-900 bg-amber-50 px-3 py-2 flex items-center gap-2.5">
                <div className="h-5 w-5 shrink-0 bg-slate-900 text-amber-400 font-black text-[10pt] flex items-center justify-center">
                  !
                </div>
                <div className="text-[8.2pt] font-bold text-slate-900">
                  Dieses Aufgabenheft bitte erst nach Aufforderung durch die Prüfungsaufsicht umblättern!
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2 border-t border-slate-300 flex justify-between text-[7.8pt] text-slate-500">
              <span>
                {SPRECHEN_TIMING.versionCode} &middot; {exam.serialNumber}
              </span>
              <span className="italic">Aufgabenheft erst nach Aufforderung umblättern</span>
              <span className="font-bold text-slate-700">Seite 1 &bull; Titelblatt</span>
            </div>
          </article>

          {/* ======================================================= */}
          {/* A4 PAGE: SPRECHEN (Speaking - Official Goethe/ÖSD A1)   */}
          {/* ======================================================= */}
          {(activeModuleFilter === 'ALL' || activeModuleFilter === 'SPRECHEN') && (
            <article
              id="a4-page-sprechen"
              className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              {/* 4 Corner Optical Registration Squares */}
              <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 bg-slate-900" />

              {/* 3-Column ÖSD / Goethe Institutional Masthead */}
              <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900">
                <div className="shrink-0">
                  <div className="text-[19pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                    ösd
                  </div>
                  <div className="text-[7.5pt] text-slate-500 mt-0.5 tabular-nums">
                    {SPRECHEN_TIMING.osdCode}
                  </div>
                </div>
                <div className="bg-slate-900 text-white px-5 py-1.5 text-[9pt] font-bold tracking-wide text-center">
                  {isOsd
                    ? 'ÖSD Zertifikat A1 · ÖSD SPRECHEN EXAMS'
                    : 'Goethe-Zertifikat A1 / ÖSD A1 · Modul Sprechen'}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10.5pt] font-black text-slate-900 leading-tight">
                    GOETHE-INSTITUT
                  </div>
                  <div className="text-[7.5pt] font-bold text-teal-600 tracking-wider">
                    ZERTIFIZIERT &middot; CEFR A1
                  </div>
                </div>
              </div>

              <div className="pt-1.5 mb-3.5 text-[8.2pt] font-bold uppercase tracking-wider text-slate-600">
                MODUL SPRECHEN &middot; TEIL 1&ndash;3 &middot;{' '}
                {renderInlineInput(
                  exam.serialNumber,
                  (v) => updateExamMeta('serialNumber', v),
                  'meta_serial_SPRECHEN',
                  { labelHint: 'Seriennummer' }
                )}
              </div>

              <div className="space-y-5">
                {/* TEIL 1 */}
                {exam.sprechenTeile[0] && (
                  <section className="border-[1.5px] border-slate-900 bg-white">
                    <div className="bg-slate-900 text-white px-3.5 py-1.5 flex items-center justify-between text-[9pt] font-bold tracking-wide">
                      <span>
                        {renderInlineInput(
                          exam.sprechenTeile[0].title,
                          (v) => updateSprechenTeil(0, 'title', v),
                          'sprechen_t1_title',
                          { className: 'text-white font-bold' }
                        )}
                      </span>
                      <span className="text-slate-300 text-[8.5pt] font-normal">
                        Gesprächszeit: ca. 4 Min. &middot; max. 30 Punkte
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="text-[8.5pt] font-bold uppercase tracking-wide text-slate-900 mb-1">
                        SITUATION &amp; KONTEXT:
                      </div>
                      <div className="text-[9.5pt] text-slate-800 mb-3">
                        {renderInlineInput(
                          exam.sprechenTeile[0].promptContent,
                          (v) => updateSprechenTeil(0, 'promptContent', v),
                          'sprechen_t1_prompt',
                          { asTextArea: true, rows: 2 }
                        )}
                      </div>
                      <div className="text-[8.5pt] font-bold uppercase tracking-wide text-slate-900 mb-2">
                        PLANUNGSPUNKTE (LEITPUNKTE) &ndash; Alle Punkte gemeinsam besprechen:
                      </div>
                      <ul className="space-y-1.5 list-none p-0 m-0">
                        {exam.sprechenTeile[0].bulletPoints.map((bp, bpIdx) => (
                          <li key={bpIdx} className="flex items-start gap-2.5 text-[9.5pt] font-bold text-slate-900">
                            <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-slate-900 text-[8pt] font-bold text-white mt-0.5">
                              {bpIdx + 1}
                            </span>
                            <span className="flex-1">
                              {renderInlineInput(
                                bp,
                                (newBp) => {
                                  const nextBp = [...exam.sprechenTeile[0].bulletPoints];
                                  nextBp[bpIdx] = newBp;
                                  updateSprechenTeil(0, 'bulletPoints', nextBp);
                                },
                                `sprechen_t1_bp_${bpIdx}`
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-2 border-t border-slate-200 text-[8.5pt] italic text-slate-600">
                        Hinweis: {exam.sprechenTeile[0].instruction}
                      </div>
                    </div>
                  </section>
                )}

                {/* VORBEREITUNGSNOTIZEN TEIL 1 */}
                {exam.sprechenTeile[0] && (
                  <div>
                    <div className="text-[8.5pt] font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                      VORBEREITUNGSNOTIZEN TEIL 1 (15 Min. Vorbereitungszeit &ndash; Stichpunkte):
                    </div>
                    <div className="border-[1.5px] border-slate-900 bg-white">
                      {Array.from({ length: 14 }).map((_, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-center border-b border-slate-300 last:border-b-0 h-8"
                        >
                          <span className="w-7 text-center text-[8pt] font-bold text-slate-400 border-r border-slate-300 h-full flex items-center justify-center tabular-nums">
                            {rIdx + 1}
                          </span>
                          <div className="flex-1 h-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TEIL 2: EIN THEMA PRÄSENTIEREN (5 FOLIEN) */}
                {exam.sprechenTeile[1] && (
                  <section className="border-[1.5px] border-slate-900 bg-white">
                    <div className="bg-slate-900 text-white px-3.5 py-1.5 flex items-center justify-between text-[9pt] font-bold tracking-wide">
                      <span>
                        {renderInlineInput(
                          exam.sprechenTeile[1].title,
                          (v) => updateSprechenTeil(1, 'title', v),
                          'sprechen_t2_title',
                          { className: 'text-white font-bold' }
                        )}
                      </span>
                      <span className="text-slate-300 text-[8.5pt] font-normal">
                        Gesprächszeit: ca. 5 Min. &middot; max. 35 Punkte
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="border border-slate-300 bg-slate-50 p-3 mb-3">
                        <div className="text-[8.5pt] font-bold uppercase tracking-wide text-slate-900 mb-1">
                          THEMENWAHL (Wählen Sie Thema A oder Thema B):
                        </div>
                        <div className="text-[9.5pt] text-slate-900 mb-1.5 space-y-0.5">
                          <div>
                            <strong>
                              &#x25A1; Thema A: {getTeil2TopicLabel(exam.sprechenTeile[1], exam.theme)}
                            </strong>
                          </div>
                          <div>&#x25A1; Thema B: Alltag &amp; Gesellschaft (Alternativthema)</div>
                        </div>
                        <div className="text-[8.8pt] italic text-slate-700">
                          {renderInlineInput(
                            exam.sprechenTeile[1].promptContent,
                            (v) => updateSprechenTeil(1, 'promptContent', v),
                            'sprechen_t2_prompt',
                            { asTextArea: true, rows: 2 }
                          )}
                        </div>
                      </div>

                      <div className="text-[8.5pt] font-bold uppercase tracking-wide text-slate-900 mb-2">
                        STRUKTUR DER PRÄSENTATION (5 FOLIEN):
                      </div>
                      <div className="space-y-2">
                        {SPRECHEN_FOLIEN.map((folie) => (
                          <div
                            key={folie.folieNumber}
                            className="border border-slate-900 bg-white"
                          >
                            <div className="bg-slate-100 border-b border-slate-300 px-2.5 py-1 flex items-center gap-2 text-[9pt] font-bold text-slate-900">
                              <span className="inline-flex h-[17px] w-[17px] items-center justify-center rounded-full bg-slate-900 text-[8pt] font-bold text-white">
                                {folie.folieNumber}
                              </span>
                              <span>{folie.title}</span>
                            </div>
                            <div className="px-3 py-2">
                              <p className="text-[8.2pt] italic text-slate-600 m-0 mb-1.5">
                                {folie.cue}
                              </p>
                              <div className="border-b border-dashed border-slate-300 text-[8pt] text-slate-400 h-6 flex items-end pb-0.5">
                                Notizen:
                              </div>
                              <div className="border-b border-dashed border-slate-300 h-7" />
                              <div className="border-b border-dashed border-slate-300 h-7" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* TEIL 3: ÜBER EIN THEMA SPRECHEN */}
                {exam.sprechenTeile[2] && (
                  <section className="border-[1.5px] border-slate-900 bg-white">
                    <div className="bg-slate-900 text-white px-3.5 py-1.5 flex items-center justify-between text-[9pt] font-bold tracking-wide">
                      <span>
                        {renderInlineInput(
                          exam.sprechenTeile[2].title,
                          (v) => updateSprechenTeil(2, 'title', v),
                          'sprechen_t3_title',
                          { className: 'text-white font-bold' }
                        )}
                      </span>
                      <span className="text-slate-300 text-[8.5pt] font-normal">
                        Gesprächszeit: ca. 6 Min. &middot; max. 35 Punkte
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="border border-slate-300 bg-slate-50 p-3 mb-3">
                        <div className="text-[8.5pt] font-bold text-slate-700 mb-0.5">
                          Partner-Interaktion: Rückmeldung geben &amp; Anschlussfrage stellen
                        </div>
                        <div className="text-[9.5pt] text-slate-900">
                          {renderInlineInput(
                            exam.sprechenTeile[2].promptContent,
                            (v) => updateSprechenTeil(2, 'promptContent', v),
                            'sprechen_t3_prompt',
                            { asTextArea: true, rows: 2 }
                          )}
                        </div>
                      </div>
                      <div className="border-[1.5px] border-slate-900 bg-white text-[8.5pt]">
                        <div className="bg-slate-100 border-b border-slate-300 px-3 py-1.5 font-bold text-[8pt] uppercase tracking-wide text-slate-700">
                          Notizen für Rückmeldung &amp; Anschlussfragen (Teil 3):
                        </div>
                        {Array.from({ length: 8 }).map((_, rIdx) => (
                          <div
                            key={rIdx}
                            className="flex items-center border-b border-slate-300 last:border-b-0 h-8"
                          >
                            <span className="w-7 text-center text-[8pt] font-bold text-slate-400 border-r border-slate-300 h-full flex items-center justify-center tabular-nums">
                              {rIdx + 1}
                            </span>
                            <div className="flex-1 h-full" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* OFFICIAL EXAMINER RUBRIC BOX */}
                <section className="border-[1.5px] border-slate-900 bg-white">
                  <div className="bg-slate-900 text-white px-3.5 py-1.5 text-[8.8pt] font-bold tracking-wide">
                    BEWERTUNG SPRECHEN &middot; NUR FÜR DIE PRÜFUNGSKOMMISSION (OFFICIAL USE ONLY):
                  </div>
                  <div className="p-3 text-[8.5pt] text-slate-800 space-y-1">
                    {SPRECHEN_RUBRIC_ROWS.map((row, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2">
                        <div>
                          <strong className="text-slate-900">{row.part}:</strong>{' '}
                          <span className="font-mono text-[8.2pt]">{row.criteria}</span>
                        </div>
                        <span className="font-mono font-bold text-slate-900 whitespace-nowrap">
                          = {row.total}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-slate-300 pt-2 mt-2 font-bold text-slate-900 font-mono text-[8.5pt]">
                      GESAMTERGEBNIS: [ &nbsp; &nbsp; / 100 Punkte] &nbsp;&nbsp; STATUS: [ &nbsp; ] BESTANDEN (ab 60 P.) &nbsp; [ &nbsp; ] NICHT BESTANDEN
                    </div>
                    <div className="pt-1 text-[8pt] text-slate-600">
                      Prüfer/-in 1: _________________________ &nbsp;&nbsp; Prüfer/-in 2: _________________________ &nbsp;&nbsp; Datum: ____________
                    </div>
                  </div>
                </section>
              </div>

              <div className="mt-6 pt-2 border-t border-slate-300 flex justify-between text-[8pt] text-slate-500">
                <span>
                  {SPRECHEN_TIMING.versionCode} &middot; {exam.serialNumber}
                </span>
                <span className="italic">Ende des Moduls Sprechen</span>
                <span className="font-bold text-slate-700">
                  Seite {activeModuleFilter === 'ALL' ? 2 : 1} &bull; ÖSD / Goethe A1
                </span>
              </div>
            </article>
          )}

        </div>
      </div>
    </div>
  );
};
