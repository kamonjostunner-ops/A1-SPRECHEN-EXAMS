import React, { useState } from 'react';
import {
  PenLine,
  Printer,
  Save,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import { getSprechenSpec } from '../data/sprechenSpec';
import {
  ExamSet,
  ExportScope,
  isA2ExamSet,
} from '../types/exam';
import {
  splitAnswerBlocksByPictures,
  updateAnswerBlockForPicture,
} from '../utils/osdAnswerHelpers';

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
  const { candidateDetails, updateCandidateDetails } = useExam();
  const [activeModuleFilter, setActiveModuleFilter] = useState<'ALL' | 'OSD_SPRECHEN' | 'ANSWERS'>('ALL');
  const [zoomScale, setZoomScale] = useState<number>(0.92);
  const [editModeActive, setEditModeActive] = useState<boolean>(true);
  const [activeEditingField, setActiveEditingField] = useState<string | null>(null);

  const isA2 = isA2ExamSet(exam);
  const spec = getSprechenSpec(isA2);
  const levelTag = isA2 ? 'A2' : 'A1';
  const taskPoints = isA2 ? 10 : 25;
  const totalQuestionPages = exam.sprechenTeile.length + (activeModuleFilter === 'ALL' ? 1 : 0);
  const pageOffset = activeModuleFilter === 'ALL' ? 1 : 0;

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
        ÖSD Zertifikat A1 &bull; {moduleTitle}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-200/90 shadow-xl overflow-hidden dark:border-slate-800 dark:bg-slate-950">
      {/* A4 LIVE EDITOR TOOLBAR */}
      <div className="print:hidden sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-slate-900 px-4 py-2.5 text-white shadow-md">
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
              { id: 'ALL' as const, label: 'Titelblatt + Fragenbogen' },
              { id: 'OSD_SPRECHEN' as const, label: 'Nur Fragenbogen' },
              { id: 'ANSWERS' as const, label: 'Antworten & Bewertung (Getrennt)' },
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
                    : activeModuleFilter === 'ANSWERS'
                    ? 'ANSWER_KEY'
                    : isA2
                    ? 'OSD_A2_SPRECHEN'
                    : 'OSD_SPRECHEN'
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
      <div className="print:hidden bg-amber-50 border-b border-amber-200/80 px-4 py-1.5 text-xs text-amber-950 dark:bg-amber-950/40 dark:border-amber-900/60 dark:text-amber-200 flex items-center justify-between">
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
      <div className="overflow-auto p-4 sm:p-8 flex justify-center bg-slate-300/80 dark:bg-slate-950/90 min-h-[800px] print:p-0 print:bg-white print:overflow-visible print:min-h-0">
        <div
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="a4-print-canvas space-y-12 print:space-y-0"
        >
          {/* ======================================================= */}
          {/* A4 PAGE 1: MERGED MINIMALISTIC TITELBLATT & ÜBERSICHT   */}
          {/* ======================================================= */}
          {activeModuleFilter === 'ALL' && (
          <article
            id="a4-page-titelblatt"
            className="a4-sheet relative w-[210mm] h-[297mm] overflow-hidden box-border bg-white text-slate-900 p-[13mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans flex flex-col justify-between"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            <div>
              {/* 4 Corner Optical Registration Squares */}
              <span aria-hidden="true" className="absolute top-2.5 left-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute top-2.5 right-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5 bg-slate-900" />

              {/* 3-Column ÖSD Institutional Masthead */}
              <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900">
                <div className="shrink-0">
                  <div className="text-[18pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                    ösd
                  </div>
                  <div className="text-[7.2pt] text-slate-500 mt-0.5 tabular-nums">
                    {spec.timing.osdCode}
                  </div>
                </div>
                <div className="bg-slate-900 text-white px-5 py-1.5 text-[8.8pt] font-bold tracking-wide text-center">
                  {spec.timing.examName} &middot; {levelTag} ÖSD SPRECHEN EXAMS
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10pt] font-black text-slate-900 leading-tight">
                    {spec.timing.examName.toUpperCase()}
                  </div>
                  <div className="text-[7.2pt] font-bold text-teal-600 tracking-wider">
                    ZERTIFIZIERT &middot; CEFR {levelTag}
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

              {/* 1. Compact Title Header Block with Level Seal */}
              <div className="bg-slate-900 text-white px-4 py-3 mb-3.5 flex items-center justify-between gap-4">
                <div>
                  <h1 className="text-[13.5pt] font-black tracking-wide text-white m-0">
                    {spec.timing.examName.toUpperCase()} &middot; SPRECHEN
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
                  {levelTag}
                </div>
              </div>

              {/* 2. Compact 3-Row Candidate Details Box */}
              <div className="border-[1.5px] border-slate-900 bg-white mb-3.5">
                <div className="bg-slate-900 text-white px-3 py-1 text-[8pt] font-bold tracking-wide">
                  TEILNEHMERDATEN &middot; BITTE VOR PRÜFUNGSBEGINN IN DRUCKSCHRIFT AUSFÜLLEN:
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Familienname / Nachname:
                    </div>
                    <div className="border-b border-slate-500 min-h-[16px] text-[9pt] font-semibold text-slate-900">
                      {renderInlineInput(
                        candidateDetails.lastName,
                        (v) => updateCandidateDetails({ lastName: v }),
                        'cand_lastName',
                        { placeholder: ' ', labelHint: 'Familienname' }
                      )}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Vorname(n):
                    </div>
                    <div className="border-b border-slate-500 min-h-[16px] text-[9pt] font-semibold text-slate-900">
                      {renderInlineInput(
                        candidateDetails.firstName,
                        (v) => updateCandidateDetails({ firstName: v }),
                        'cand_firstName',
                        { placeholder: ' ', labelHint: 'Vorname' }
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Teilnehmernummer (ID):
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center justify-center w-4 h-4.5 border border-slate-900 bg-white font-mono text-[8pt] font-bold text-slate-900"
                        >
                          {candidateDetails.candidateId[i] || ''}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Geburtsdatum (TT.MM.JJJJ):
                    </div>
                    <div className="border-b border-slate-500 min-h-[16px] font-mono text-[8.8pt] font-semibold text-slate-900">
                      {renderInlineInput(
                        candidateDetails.birthDate,
                        (v) => updateCandidateDetails({ birthDate: v }),
                        'cand_birthDate',
                        { placeholder: 'TT.MM.JJJJ', labelHint: 'Geburtsdatum' }
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200">
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Prüfungszentrum / Prüfungsdatum:
                    </div>
                    <div className="border-b border-slate-500 min-h-[16px] text-[8.8pt] font-semibold text-slate-900">
                      {renderInlineInput(
                        [candidateDetails.examCenter, candidateDetails.examDate].filter(Boolean).join(' · '),
                        (v) => updateCandidateDetails({ examCenter: v }),
                        'cand_center',
                        { placeholder: ' ', labelHint: 'Prüfungszentrum' }
                      )}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="text-[7.5pt] font-bold text-slate-700 mb-1">
                      Unterschrift Teilnehmer/-in:
                    </div>
                    <div className="border-b border-slate-500 h-4" />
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
                    {spec.timing.examDurationLabel} (Teil 1&ndash;{exam.sprechenTeile.length})
                  </div>
                </div>
                <div className="p-2 border-r border-slate-300">
                  <div className="text-[6.8pt] font-bold uppercase tracking-wider text-slate-500">
                    Bewertung &amp; Ziel
                  </div>
                  <div className="text-[8.2pt] font-bold text-slate-900 mt-0.5 tabular-nums">
                    {spec.timing.totalPoints} Punkte (ab {spec.timing.passingPoints} P. bestanden)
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
                    {isA2 ? (
                      <>
                        <strong>Prüfungsablauf (ÖSD A2):</strong> Aufgabe 1 (Über etwas sprechen / Sich vorstellen — 5 Themen aus 6 wählen + Fragen), Aufgabe 2 (Gemeinsam eine Aufgabe lösen — Planung im Dialog).
                      </>
                    ) : (
                      <>
                        <strong>Prüfungsablauf (ÖSD A1):</strong> Aufgabe 1 (Sich vorstellen — 4 Themen aus 6 wählen), Aufgabe 2 (Situationen beschreiben — 1 aus 3 Bildern), Aufgabe 3 (Miteinander sprechen — Alltagssituation).
                      </>
                    )}
                  </li>
                  <li>
                    <strong>Vortragsweise:</strong> Sprechen Sie direkt, freundlich und in {isA2 ? 'zusammenhängenden A2-Sätzen' : 'einfachen, klaren A1-Sätzen'} mit Ihrem Partner / Ihrer Partnerin.
                  </li>
                  <li>
                    <strong>Reglement:</strong> Wörterbücher, Mobiltelefone, Smartwatches und sonstige Hilfsmittel sind nicht gestattet.
                  </li>
                </ul>
              </div>

              {/* 5. Compact Prüfungsübersicht Table */}
              <div className="border border-slate-300 bg-slate-50 p-2.5 mb-3.5">
                <div className="text-[7.8pt] font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                  ÜBERSICHT DER SPRECHTEILE ({levelTag}):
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
                    {spec.overviewRows.map((row, idx) => (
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
                {spec.timing.versionCode} &middot; {exam.serialNumber}
              </span>
              <span className="italic">Aufgabenheft erst nach Aufforderung umblättern</span>
              <span className="font-bold text-slate-700">Seite 1 von {totalQuestionPages} &bull; Titelblatt</span>
            </div>
          </article>
          )}

          {/* ======================================================= */}
          {/* A4 PAGES 2–4: SPRECHEN AUFGABE 1, 2, 3 (1 A4 PER TASK)  */}
          {/* ======================================================= */}
          {(activeModuleFilter === 'ALL' || activeModuleFilter === 'OSD_SPRECHEN') && (
            <>
              {/* A4 PAGE: AUFGABE 1 */}
              {exam.sprechenTeile[0] && (
                <article
                  id="a4-page-sprechen-1"
                  className="a4-sheet relative w-[210mm] h-[297mm] overflow-hidden box-border bg-white text-slate-900 p-[14mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans flex flex-col justify-between"
                  style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
                >
                  <div>
                    <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 bg-slate-900" />

                    {/* 3-Column ÖSD Institutional Masthead */}
                    <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900">
                      <div className="shrink-0">
                        <div className="text-[19pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                          ösd
                        </div>
                        <div className="text-[7.5pt] text-slate-500 mt-0.5 tabular-nums">
                          {spec.timing.osdCode}
                        </div>
                      </div>
                      <div className="bg-slate-900 text-white px-5 py-1.5 text-[9pt] font-bold tracking-wide text-center">
                        {spec.timing.examName} &middot; ÖSD SPRECHEN EXAMS
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10.5pt] font-black text-slate-900 leading-tight">
                          {spec.timing.examName.toUpperCase()}
                        </div>
                        <div className="text-[7.5pt] font-bold text-teal-600 tracking-wider">
                          ZERTIFIZIERT &middot; CEFR {levelTag}
                        </div>
                      </div>
                    </div>

                    <div className="pt-1.5 mb-3 text-[8.2pt] font-bold uppercase tracking-wider text-slate-600">
                      MODUL SPRECHEN &middot; AUFGABE 1 &middot;{' '}
                      {renderInlineInput(
                        exam.serialNumber,
                        (v) => updateExamMeta('serialNumber', v),
                        'meta_serial_SPRECHEN',
                        { labelHint: 'Seriennummer' }
                      )}
                    </div>

                    {/* Official Gray Pill Bar + Mouth Icon */}
                    <div className="mb-4">
                      <div className="flex items-center pb-1.5">
                        <div className="relative flex h-8 min-w-[250px] items-center rounded border border-slate-400 bg-slate-200/80 px-2">
                          <div className="flex h-9 w-12 -my-1 items-center justify-center rounded-full border border-slate-500 bg-white shadow-xs">
                            <img
                              src="/assets/osd/sprechen_icon.png"
                              alt="Sprechen"
                              className="h-6 w-auto object-contain"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <div className="text-[14pt] font-extrabold tracking-tight text-slate-950">
                          Sprechen
                        </div>
                        <div className="text-[9pt] font-bold text-slate-800 tabular-nums">
                          {isA2
                            ? 'insgesamt ca. 10 Minuten, max. 10 Punkte (insg. 20 P.)'
                            : 'insgesamt ca. 10 Minuten, max. 25 Punkte'}
                        </div>
                      </div>
                    </div>

                    {/* AUFGABE 1: ÜBER ETWAS SPRECHEN (SICH VORSTELLEN) */}
                    <section>
                      <div className="flex items-center justify-between border-[1.5px] border-solid border-slate-700 bg-slate-100/85 px-3 py-1.5">
                        <span className="text-[9.5pt] font-bold text-slate-950">
                          {renderInlineInput(
                            exam.sprechenTeile[0].title,
                            (v) => updateSprechenTeil(0, 'title', v),
                            'sprechen_t1_title',
                            { className: 'font-bold text-slate-950' }
                          )}
                        </span>
                      </div>
                      <div className="pt-3">
                        <div className="text-[9.5pt] text-slate-800 mb-3 leading-relaxed">
                          {renderInlineInput(
                            exam.sprechenTeile[0].instruction,
                            (v) => updateSprechenTeil(0, 'instruction', v),
                            'sprechen_t1_instruction',
                            { asTextArea: true, rows: 2 }
                          )}
                        </div>

                        {exam.sprechenTeile[0].images?.[0] && (
                          <div className="rounded-xl border border-slate-300 bg-white p-3 shadow-sm mb-3">
                            <img
                              src={exam.sprechenTeile[0].images[0].imageUrl}
                              alt={exam.sprechenTeile[0].images[0].label}
                              className="w-full max-h-[115mm] object-contain mx-auto rounded-lg"
                            />
                          </div>
                        )}

                        {exam.sprechenTeile[0].bulletPoints && exam.sprechenTeile[0].bulletPoints.length > 0 && (
                          <ul className="space-y-1 list-disc pl-6 text-[9.2pt] text-slate-900">
                            {exam.sprechenTeile[0].bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx}>{bp}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </section>
                  </div>

                  <div className="pt-2 border-t border-slate-300 flex justify-between text-[8pt] text-slate-500">
                    <span>
                      {spec.timing.versionCode} &middot; {exam.serialNumber}
                    </span>
                    <span className="italic">Aufgabe 1 &middot; Aufgabenbogen</span>
                    <span className="font-bold text-slate-700">
                      Seite {1 + pageOffset} von {totalQuestionPages} &bull; {spec.timing.examName}
                    </span>
                  </div>
                </article>
              )}

              {/* A4 PAGE: AUFGABE 2 */}
              {exam.sprechenTeile[1] && (
                <article
                  id="a4-page-sprechen-2"
                  className="a4-sheet relative w-[210mm] h-[297mm] overflow-hidden box-border bg-white text-slate-900 p-[14mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans flex flex-col justify-between"
                  style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
                >
                  <div>
                    <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 bg-slate-900" />

                    {/* 3-Column ÖSD Institutional Masthead */}
                    <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900 mb-3">
                      <div className="shrink-0">
                        <div className="text-[19pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                          ösd
                        </div>
                        <div className="text-[7.5pt] text-slate-500 mt-0.5 tabular-nums">
                          {spec.timing.osdCode}
                        </div>
                      </div>
                      <div className="bg-slate-900 text-white px-5 py-1.5 text-[9pt] font-bold tracking-wide text-center">
                        AUFGABE 2 &middot; {exam.serialNumber}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10.5pt] font-black text-slate-900 leading-tight">
                          {spec.timing.examName.toUpperCase()}
                        </div>
                        <div className="text-[7.5pt] font-bold text-teal-600 tracking-wider">
                          ZERTIFIZIERT &middot; CEFR {levelTag}
                        </div>
                      </div>
                    </div>

                    {/* AUFGABE 2 */}
                    <section>
                      <div className="flex items-center justify-between border-[1.5px] border-solid border-slate-700 bg-slate-100/85 px-3 py-1.5">
                        <span className="text-[9.5pt] font-bold text-slate-950">
                          {renderInlineInput(
                            exam.sprechenTeile[1].title,
                            (v) => updateSprechenTeil(1, 'title', v),
                            'sprechen_t2_title',
                            { className: 'font-bold text-slate-950' }
                          )}
                        </span>
                        <span className="text-[8.5pt] font-medium text-slate-600 tabular-nums">
                          insgesamt {taskPoints} Punkte
                        </span>
                      </div>
                      <div className="pt-3">
                        <div className="text-[9.2pt] text-slate-800 mb-2 leading-relaxed">
                          {renderInlineInput(
                            exam.sprechenTeile[1].instruction,
                            (v) => updateSprechenTeil(1, 'instruction', v),
                            'sprechen_t2_instr',
                            { asTextArea: true, rows: 2 }
                          )}
                        </div>
                        {exam.sprechenTeile[1].bulletPoints.length > 0 && (
                          <ul className="space-y-0.5 list-disc pl-6 mb-4 text-[9pt] text-slate-900">
                            {exam.sprechenTeile[1].bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx}>{bp}</li>
                            ))}
                          </ul>
                        )}

                        {exam.sprechenTeile[1].images && exam.sprechenTeile[1].images.length === 1 ? (
                          <div className="rounded-xl border border-slate-300 bg-white p-3 shadow-sm">
                            <img
                              src={exam.sprechenTeile[1].images[0].imageUrl}
                              alt={exam.sprechenTeile[1].images[0].label || 'Aufgabe 2 Planungstafel'}
                              className="w-full max-h-[145mm] object-contain mx-auto rounded-lg"
                            />
                          </div>
                        ) : exam.sprechenTeile[1].images && exam.sprechenTeile[1].images.length > 1 ? (
                          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            {exam.sprechenTeile[1].images.map((pic, pIdx) => (
                              <div key={pic.id}>
                                <div className="inline-flex h-5.5 w-5.5 items-center justify-center bg-neutral-600 text-white text-[8.5pt] font-bold">
                                  {pic.number || pIdx + 1}
                                </div>
                                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-400/80 bg-white shadow-sm">
                                  <img
                                    src={pic.imageUrl}
                                    alt={`Bild ${pic.number || pIdx + 1}`}
                                    className="h-full w-full object-contain"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </section>
                  </div>

                  <div className="pt-2 border-t border-slate-300 flex justify-between text-[8pt] text-slate-500">
                    <span>
                      {spec.timing.versionCode} &middot; {exam.serialNumber}
                    </span>
                    <span className="italic">Aufgabe 2 &middot; Aufgabenbogen</span>
                    <span className="font-bold text-slate-700">
                      Seite {2 + pageOffset} von {totalQuestionPages} &bull; {spec.timing.examName}
                    </span>
                  </div>
                </article>
              )}

              {/* A4 PAGE: AUFGABE 3 */}
              {exam.sprechenTeile[2] && (
                <article
                  id="a4-page-sprechen-3"
                  className="a4-sheet relative w-[210mm] h-[297mm] overflow-hidden box-border bg-white text-slate-900 p-[14mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans flex flex-col justify-between"
                  style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
                >
                  <div>
                    <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 bg-slate-900" />
                    <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 bg-slate-900" />

                    {/* 3-Column ÖSD Institutional Masthead */}
                    <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900 mb-3">
                      <div className="shrink-0">
                        <div className="text-[19pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                          ösd
                        </div>
                        <div className="text-[7.5pt] text-slate-500 mt-0.5 tabular-nums">
                          {spec.timing.osdCode}
                        </div>
                      </div>
                      <div className="bg-slate-900 text-white px-5 py-1.5 text-[9pt] font-bold tracking-wide text-center">
                        AUFGABE 3 &middot; {exam.serialNumber}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10.5pt] font-black text-slate-900 leading-tight">
                          {spec.timing.examName.toUpperCase()}
                        </div>
                        <div className="text-[7.5pt] font-bold text-teal-600 tracking-wider">
                          ZERTIFIZIERT &middot; CEFR {levelTag}
                        </div>
                      </div>
                    </div>

                    {/* AUFGABE 3: MITEINANDER SPRECHEN (IN ALLTAGSSITUATIONEN SPRECHEN) */}
                    <section>
                      <div className="flex items-center justify-between border-[1.5px] border-solid border-slate-700 bg-slate-100/85 px-3 py-1.5">
                        <span className="text-[9.5pt] font-bold text-slate-950">
                          {renderInlineInput(
                            exam.sprechenTeile[2].title,
                            (v) => updateSprechenTeil(2, 'title', v),
                            'sprechen_t3_title',
                            { className: 'font-bold text-slate-950' }
                          )}
                        </span>
                        <span className="text-[8.5pt] font-medium text-slate-600 tabular-nums">
                          insgesamt {taskPoints} Punkte
                        </span>
                      </div>
                      <div className="pt-3">
                        <div className="text-[9.5pt] text-slate-800 mb-3 leading-relaxed">
                          {renderInlineInput(
                            exam.sprechenTeile[2].instruction,
                            (v) => updateSprechenTeil(2, 'instruction', v),
                            'sprechen_t3_instr',
                            { asTextArea: true, rows: 2 }
                          )}
                        </div>

                        {exam.sprechenTeile[2].images?.[0] && (
                          <div className="rounded-xl border border-slate-300 bg-white p-3 shadow-sm mb-3">
                            <img
                              src={exam.sprechenTeile[2].images[0].imageUrl}
                              alt="Aufgabe 3 Bild"
                              className="w-full max-h-[125mm] object-contain mx-auto rounded-lg"
                            />
                          </div>
                        )}

                        {exam.sprechenTeile[2].bulletPoints && exam.sprechenTeile[2].bulletPoints.length > 0 && (
                          <ul className="space-y-1 list-disc pl-6 text-[9.2pt] text-slate-900">
                            {exam.sprechenTeile[2].bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx}>{bp}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </section>
                  </div>

                  <div className="pt-2 border-t border-slate-300 flex justify-between text-[8pt] text-slate-500">
                    <span>
                      {spec.timing.versionCode} &middot; {exam.serialNumber}
                    </span>
                    <span className="italic">Aufgabe 3 &middot; Aufgabenbogen (ohne Lösungen)</span>
                    <span className="font-bold text-slate-700">
                      Seite {3 + pageOffset} von {totalQuestionPages} &bull; {spec.timing.examName}
                    </span>
                  </div>
                </article>
              )}
            </>
          )}

          {/* ======================================================= */}
          {/* A4 PAGE (SEPARATED): ANTWORTEN & BEWERTUNG              */}
          {/* ======================================================= */}
          {activeModuleFilter === 'ANSWERS' && (
            <article
              id="a4-page-sprechen-answers"
              className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text font-sans"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 bg-slate-900" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 bg-slate-900" />

              <div className="flex items-center justify-between gap-4 pb-2 border-b-[1.5px] border-slate-900 mb-3">
                <div className="shrink-0">
                  <div className="text-[18pt] font-black leading-none tracking-tight text-[#0B4F8A]">
                    ösd
                  </div>
                  <div className="text-[7.2pt] text-slate-500 mt-0.5 tabular-nums">
                    {spec.timing.osdCode}
                  </div>
                </div>
                <div className="bg-slate-900 text-white px-5 py-1.5 text-[9pt] font-bold tracking-wide text-center">
                  Musterlösungen &amp; Bewertung (Getrennt)
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10pt] font-black text-slate-900 leading-tight">
                    {spec.timing.examName.toUpperCase()}
                  </div>
                  <div className="text-[7.2pt] font-bold text-teal-600 tracking-wider">
                    LÖSUNGSSCHLÜSSEL
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                {exam.sprechenTeile.map((teil, idx) => {
                  const isMultiImage = Boolean(teil.images && teil.images.length > 1);
                  const pairedBlocks =
                    isMultiImage && teil.images
                      ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeech, teil.images)
                      : [];

                  return (
                    <section key={teil.teilNumber} className="border border-slate-300 rounded-xl p-3.5 bg-white">
                      <div className="flex items-center justify-between border-[1.5px] border-solid border-slate-700 bg-slate-100/85 px-3 py-1.5 mb-3">
                        <span className="text-[9.2pt] font-bold text-slate-950">{teil.title}</span>
                        <span className="text-[8pt] font-medium text-slate-600">Musterlösung · max. {taskPoints} P.</span>
                      </div>

                      {isMultiImage && teil.images ? (
                        <div className="space-y-3">
                          {teil.images.map((pic, pIdx) => {
                            const picNum = pic.number || pIdx + 1;
                            const blockText = pairedBlocks[pIdx] || '';
                            return (
                              <div
                                key={pic.id}
                                className="grid grid-cols-12 gap-3 items-start rounded-lg border border-slate-200 bg-slate-50/60 p-2.5"
                              >
                                <div className="col-span-4">
                                  <div className="inline-flex h-5 w-5 items-center justify-center bg-neutral-600 text-white text-[8pt] font-bold">
                                    {picNum}
                                  </div>
                                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-300 bg-white">
                                    <img
                                      src={pic.imageUrl}
                                      alt={`Bild ${picNum}`}
                                      className="h-full w-full object-contain"
                                    />
                                  </div>
                                </div>
                                <div className="col-span-8 text-[8.3pt] text-slate-800 leading-relaxed">
                                  {renderInlineInput(
                                    blockText,
                                    (nextVal) =>
                                      updateSprechenTeil(
                                        idx,
                                        'sampleDialogueOrSpeech',
                                        updateAnswerBlockForPicture(
                                          teil.sampleDialogueOrSpeech,
                                          teil.images!,
                                          pIdx,
                                          nextVal
                                        )
                                      ),
                                    `sprechen_sample_${teil.teilNumber}_pic_${picNum}`,
                                    { asTextArea: true, rows: 6, labelHint: `Bild ${picNum} bearbeiten` }
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-[8.5pt] text-slate-800 leading-relaxed">
                          {renderInlineInput(
                            teil.sampleDialogueOrSpeech,
                            (v) => updateSprechenTeil(idx, 'sampleDialogueOrSpeech', v),
                            `sprechen_sample_${teil.teilNumber}`,
                            { asTextArea: true, rows: teil.teilNumber === 1 ? 6 : 10, labelHint: 'Musterantwort bearbeiten' }
                          )}
                        </div>
                      )}

                      {teil.usefulPhrases && teil.usefulPhrases.length > 0 && (
                        <div className="mt-3 border-t border-slate-200 pt-2.5">
                          <div className="mb-1.5 text-[7.5pt] font-bold uppercase tracking-wider text-slate-600">
                            Nützliche Redemittel / Useful Phrases:
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {teil.usefulPhrases.map((phrase, pIdx) => (
                              <div
                                key={pIdx}
                                className="rounded border border-slate-200 bg-slate-50/70 px-2 py-1.5"
                              >
                                <div className="text-[8pt] font-semibold text-slate-900 leading-snug">
                                  {phrase}
                                </div>
                                {teil.usefulPhrasesEn?.[pIdx] && (
                                  <div className="mt-0.5 border-l-2 border-slate-300 pl-1.5 text-[7.3pt] italic text-slate-600 leading-snug">
                                    {teil.usefulPhrasesEn[pIdx]}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* OFFICIAL EXAMINER RUBRIC BOX (Strictly in separated Answers & Evaluation section) */}
                <section className="border border-slate-400 rounded-xl bg-white overflow-hidden">
                  <div className="border-b-[1.5px] border-solid border-slate-700 bg-slate-100 px-3.5 py-2 text-[8.8pt] font-bold text-slate-950">
                    BEWERTUNG SPRECHEN &middot; NUR FÜR DIE PRÜFUNGSKOMMISSION ({spec.timing.totalPoints} PUNKTE):
                  </div>
                  <div className="p-3.5 text-[8.5pt] text-slate-800 space-y-1">
                    {spec.rubricRows.map((row, idx) => (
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
                      GESAMTERGEBNIS: [ &nbsp; &nbsp; / {spec.timing.totalPoints} Punkte] &nbsp;&nbsp; STATUS: [ &nbsp; ] BESTANDEN (ab {spec.timing.passingPoints} P.) &nbsp; [ &nbsp; ] NICHT BESTANDEN
                    </div>
                    <div className="pt-1 text-[8pt] text-slate-600">
                      Prüfer/-in 1: _________________________ &nbsp;&nbsp; Prüfer/-in 2: _________________________ &nbsp;&nbsp; Datum: ____________
                    </div>
                  </div>
                </section>
              </div>

              <div className="mt-6 pt-2 border-t border-slate-300 flex justify-between text-[8pt] text-slate-500">
                <span>
                  {spec.timing.versionCode} &middot; {exam.serialNumber}
                </span>
                <span className="italic">Getrennter Lösungs- &amp; Bewertungsbogen</span>
                <span className="font-bold text-slate-700">Lösungen &bull; {spec.timing.examName}</span>
              </div>
            </article>
          )}

        </div>
      </div>
    </div>
  );
};
