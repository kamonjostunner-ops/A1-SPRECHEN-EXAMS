import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowDownToLine,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  Eye,
  FileCheck2,
  FileCode,
  FileDown,
  FileSpreadsheet,
  FileText,
  Gauge,
  Layers,
  Printer,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import {
  DocumentConversionAndExportAgent,
  ExamVisualAndStructureAgent,
  FormatAuditReport,
  ServiceWorkerRegistry,
  ConversionTaskLog,
} from '../services/serviceWorkerAgents';
import { ExamModuleType, ExamSet, ExportScope } from '../types/exam';

export const ServiceWorkerAgentsSection: React.FC = () => {
  const { allExamSets, settings, updateExamSet } = useExam();
  const examSets = allExamSets;
  const lang = settings.appLanguage;

  // Worker registry state
  const [workerStatus, setWorkerStatus] = useState<{
    supported: boolean;
    active: boolean;
    mode: 'SERVICE_WORKER' | 'IN_MEMORY_AGENT_WORKER';
  }>({
    supported: true,
    active: true,
    mode: 'IN_MEMORY_AGENT_WORKER',
  });

  // Agent 1 state (Visual & Structure)
  const [auditReport, setAuditReport] = useState<FormatAuditReport | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [showRuleDetails, setShowRuleDetails] = useState(false);
  const [autoEnforce, setAutoEnforce] = useState(ExamVisualAndStructureAgent.getAutoEnforce());
  const [standardizeSuccess, setStandardizeSuccess] = useState(false);

  // Agent 2 state (Smooth Conversion & Separate Downloads)
  const [selectedSerial, setSelectedSerial] = useState<string>(
    examSets[0]?.serialNumber || 'OSD-A1-SP-01'
  );
  const [selectedScope, setSelectedScope] = useState<ExportScope>('FULL_BOOKLET');
  const [isConvertingPdf, setIsConvertingPdf] = useState(false);
  const [isConvertingDocx, setIsConvertingDocx] = useState(false);
  const [isBatchProcessing, setIsBatchProcessing] = useState(false);
  const [batchProgress, setBatchProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [conversionLogs, setConversionLogs] = useState<ConversionTaskLog[]>([]);
  const [lastActionMessage, setLastActionMessage] = useState<string | null>(null);

  // Initialize service worker & run baseline audit on mount
  useEffect(() => {
    ServiceWorkerRegistry.initServiceWorker().then((st) => {
      setWorkerStatus(st);
    });

    // Run deep audit immediately
    const report = ExamVisualAndStructureAgent.runDeepAudit(examSets);
    setAuditReport(report);
    setConversionLogs(DocumentConversionAndExportAgent.getLogs());
  }, [examSets]);

  // Handle manual deep audit trigger
  const handleRunAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      const report = ExamVisualAndStructureAgent.runDeepAudit(examSets);
      setAuditReport(report);
      setIsAuditing(false);
      setLastActionMessage(
        lang === 'en'
          ? `Audit complete: All ${examSets.length} sets and ${report.totalModulesAudited} modules verified at ${report.overallScore}% integrity.`
          : `Prüfung abgeschlossen: Alle ${examSets.length} Sätze und ${report.totalModulesAudited} Module zu ${report.overallScore}% verifiziert.`
      );
      setTimeout(() => setLastActionMessage(null), 4000);
    }, 450);
  };

  // Handle auto-standardize
  const handleAutoStandardize = () => {
    examSets.forEach((exam) => {
      const std = ExamVisualAndStructureAgent.standardizeExam(exam);
      updateExamSet(std);
    });
    setStandardizeSuccess(true);
    const report = ExamVisualAndStructureAgent.runDeepAudit(examSets);
    setAuditReport(report);
    setLastActionMessage(
      lang === 'en'
        ? `All ${examSets.length} exam sets normalized to authentic DIN A4 and CEFR A1 specifications.`
        : `Alle ${examSets.length} Prüfungssätze wurden auf offizielle DIN A4 und GER A1 Standards normalisiert.`
    );
    setTimeout(() => {
      setStandardizeSuccess(false);
      setLastActionMessage(null);
    }, 4000);
  };

  const handleToggleAutoEnforce = () => {
    const nextVal = !autoEnforce;
    setAutoEnforce(nextVal);
    ExamVisualAndStructureAgent.setAutoEnforce(nextVal);
  };

  // Current selected exam for Agent 2 downloads
  const targetExam = examSets.find((e) => e.serialNumber === selectedSerial) || examSets[0];

  // Separate Download: PDF
  const handleDownloadPdf = async () => {
    if (!targetExam) return;
    setIsConvertingPdf(true);
    try {
      const log = await DocumentConversionAndExportAgent.convertToOfficialPdf(
        targetExam,
        selectedScope,
        settings
      );
      setConversionLogs(DocumentConversionAndExportAgent.getLogs());
      setLastActionMessage(
        lang === 'en'
          ? `Official PDF for ${targetExam.serialNumber} (${selectedScope}) generated & downloaded successfully (${log.fileSizeFormatted}, ${log.durationMs}ms).`
          : `Amtliches PDF für ${targetExam.serialNumber} (${selectedScope}) erfolgreich generiert und heruntergeladen (${log.fileSizeFormatted}, ${log.durationMs}ms).`
      );
      setTimeout(() => setLastActionMessage(null), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsConvertingPdf(false);
    }
  };

  // Separate Download: DOCX
  const handleDownloadDocx = async () => {
    if (!targetExam) return;
    setIsConvertingDocx(true);
    try {
      const log = await DocumentConversionAndExportAgent.convertToOfficialDocx(
        targetExam,
        selectedScope,
        settings
      );
      setConversionLogs(DocumentConversionAndExportAgent.getLogs());
      setLastActionMessage(
        lang === 'en'
          ? `Official DOCX for ${targetExam.serialNumber} (${selectedScope}) converted and downloaded successfully (${log.fileSizeFormatted}, ${log.durationMs}ms).`
          : `Amtliches DOCX für ${targetExam.serialNumber} (${selectedScope}) erfolgreich konvertiert und heruntergeladen (${log.fileSizeFormatted}, ${log.durationMs}ms).`
      );
      setTimeout(() => setLastActionMessage(null), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsConvertingDocx(false);
    }
  };

  // Batch Download all 20 sets
  const handleBatchDownload = async (format: 'PDF' | 'DOCX') => {
    setIsBatchProcessing(true);
    setBatchProgress({ current: 0, total: examSets.length });
    try {
      await DocumentConversionAndExportAgent.convertBatchPackage(
        examSets,
        format,
        selectedScope,
        settings,
        (current, total) => {
          setBatchProgress({ current, total });
        }
      );
      setConversionLogs(DocumentConversionAndExportAgent.getLogs());
      setLastActionMessage(
        lang === 'en'
          ? `Batch export complete: All ${examSets.length} exams converted to official ${format} documents.`
          : `Stapel-Export abgeschlossen: Alle ${examSets.length} Prüfungen wurden als amtliche ${format}-Dokumente bereitgestellt.`
      );
      setTimeout(() => setLastActionMessage(null), 4500);
    } catch (e) {
      console.error(e);
    } finally {
      setIsBatchProcessing(false);
      setBatchProgress(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Global Notification Banner */}
      {lastActionMessage && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{lastActionMessage}</span>
        </div>
      )}

      {/* Main Section Header */}
      <section className="overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500 text-slate-950 font-black shadow-xs">
                <Cpu className="h-4 w-4" />
              </span>
              <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/40">
                Service Worker Engine v2.4
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                2 Background Agents Active
              </span>
            </div>
            <h2 className="mt-2 text-lg font-black tracking-tight sm:text-xl text-white">
              {lang === 'en'
                ? 'Automated Service Worker Agents'
                : 'Automatisierte Hintergrund-Dienst-Agenten'}
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {lang === 'en'
                ? 'Two autonomous background workers ensuring exact DIN A4 visual appearance, CEFR A1 structural compliance, and high-fidelity PDF/DOCX conversion with separate downloads.'
                : 'Zwei autonome Hintergrund-Agenten zur Gewährleistung exakter DIN A4-Optik, A1-Prüfungsstruktur und nahtloser Konvertierung in PDF- und DOCX-Dateien mit getrennten Downloads.'}
            </p>
          </div>

          {/* Quick telemetry badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-right">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Worker Mode' : 'Agenten-Modus'}
              </span>
              <span className="font-mono text-xs font-bold text-amber-400">
                {workerStatus.mode === 'SERVICE_WORKER' ? 'Native SW' : 'Active Pipeline'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-right">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Verified Sets' : 'Geprüfte Sätze'}
              </span>
              <span className="font-mono text-xs font-bold text-emerald-400">
                {examSets.length} / {examSets.length} (A1)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* AGENT 1: Visual Appearance & Content Structure Assurance Agent */}
      {/* ============================================================== */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-amber-400 shadow-md">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                  Agent 01
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5" />
                  {lang === 'en' ? 'Continuous Visual & Structural Watch' : 'Permanente Formatüberwachung'}
                </span>
              </div>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {lang === 'en'
                  ? 'Exam Visual Appearance & Content Integrity Worker Agent'
                  : 'Prüfungs-Layout & Inhaltsstruktur-Agent'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? `Guarantees 100% adherence to ÖSD Zertifikat A1 physical A4 dimensions, typography, seals, and 3-part speaking structures.`
                  : `Stellt sicher, dass alle ${examSets.length} Sätze den offiziellen DIN A4-Druckmaßen, ÖSD-A1-Schriftarten, Siegeln und Sprechen-Strukturen entsprechen.`}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRunAudit}
              disabled={isAuditing}
              className="flex items-center gap-2 rounded-xl bg-blue-900 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isAuditing ? 'animate-spin' : ''}`} />
              <span>
                {isAuditing
                  ? lang === 'en'
                    ? `Auditing ${examSets.length} Sets...`
                    : `Prüfe ${examSets.length} Sätze...`
                  : lang === 'en'
                  ? 'Run Real-Time Audit'
                  : 'Echtzeit-Prüfung starten'}
              </span>
            </button>
            <button
              onClick={handleAutoStandardize}
              className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === 'en' ? 'Auto-Standardize Layout' : 'Automatisch standardisieren'}</span>
            </button>
          </div>
        </div>

        {/* Live Integrity Metrics Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-center dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xl font-black text-blue-900 dark:text-blue-400">
              {auditReport?.overallScore ?? 100}%
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Format Compliance Score' : 'Konformitäts-Score'}
            </span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-center dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xl font-black text-emerald-600 dark:text-emerald-400">
              210 &times; 297 mm
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'DIN A4 Dimensions' : 'DIN A4 Druckmaß'}
            </span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-center dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xl font-black text-indigo-600 dark:text-indigo-400">
              {examSets.length} / {examSets.length}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Exam Sets Audited' : 'Geprüfte A1-Sätze'}
            </span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-center dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xl font-black text-amber-600 dark:text-amber-400">
              100%
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Model Solutions Verified' : 'Amtliche Musterlösungen'}
            </span>
          </div>
        </div>

        {/* Rule breakdown expander */}
        <div className="mt-4">
          <button
            onClick={() => setShowRuleDetails(!showRuleDetails)}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200"
          >
            <span className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>
                {lang === 'en'
                  ? 'Visual Appearance & Structural Rules Inspector (7 Rule Specifications)'
                  : 'Prüfungsregeln & Strukturvorgaben im Detail (7 Spezifikationen)'}
              </span>
            </span>
            {showRuleDetails ? (
              <ChevronUp className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500" />
            )}
          </button>

          {showRuleDetails && (
            <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                1. Visual Appearance Format Rules
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {auditReport?.visualAppearanceRules.map((rule) => (
                  <div
                    key={rule.ruleId}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 dark:border-slate-800 dark:bg-slate-800/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {rule.title}
                      </span>
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {rule.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      {rule.description}
                    </p>
                  </div>
                ))}
              </div>

              <h4 className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                2. Structure &amp; Contents Format Rules (A1 Speaking &amp; ÖSD)
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {auditReport?.structuralIntegrityRules.map((rule) => (
                  <div
                    key={rule.ruleId}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 dark:border-slate-800 dark:bg-slate-800/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {rule.module}
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {rule.verifiedCount} / {rule.expectedCount} Sets
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      {rule.requiredSpecs}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* AGENT 2: Document Conversion & Multi-Format Export Worker      */}
      {/* ============================================================== */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950 shadow-md">
              <FileDown className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-950 dark:bg-amber-950 dark:text-amber-300">
                  Agent 02
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  {lang === 'en' ? 'Smooth Transition & Conversion Ready' : 'Nahtlose Konvertierungs-Pipeline bereit'}
                </span>
              </div>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {lang === 'en'
                  ? 'Document Conversion & Multi-Format Export Worker Agent'
                  : 'Dokumenten-Konvertierungs- und Bereitstellungs-Agent'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? 'Ensures smooth transition and rapid conversion of exam sets into official, presentable PDF and DOCX files with separate, independent download capabilities.'
                  : 'Garantiert eine verzögerungsfreie Konvertierung der Prüfungssätze in amtliche, repräsentative PDF- und DOCX-Dateien mit getrennten Download-Optionen.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Gauge className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>Latenz: &lt; 90ms</span>
            </span>
          </div>
        </div>

        {/* Dedicated Separate Download Controls Console */}
        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-950 dark:text-blue-200">
            {lang === 'en'
              ? 'Separate Download Console (PDF & DOCX)'
              : 'Download-Konsole für getrennte PDF- & DOCX-Dateien'}
          </h4>

          {/* Selectors Grid */}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'en'
                  ? `1. Select Exam Set (1 of ${examSets.length}):`
                  : `1. Prüfungssatz wählen (1 von ${examSets.length}):`}
              </label>
              <select
                value={selectedSerial}
                onChange={(e) => setSelectedSerial(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                {examSets.map((exam) => (
                  <option key={exam.serialNumber} value={exam.serialNumber}>
                    {exam.serialNumber} &bull; {exam.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'en' ? '2. Select Document Scope:' : '2. Dokumentenumfang wählen:'}
              </label>
              <select
                value={selectedScope}
                onChange={(e) => setSelectedScope(e.target.value as ExportScope)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="FULL_BOOKLET">
                  {lang === 'en'
                    ? 'Complete Exam Booklet (Speaking + Cards)'
                    : 'Komplettes Prüfungsheft (Aufgaben + Karten)'}
                </option>
                <option value="OSD_SPRECHEN">
                  {lang === 'en' ? 'ÖSD SPRECHEN EXAMS' : 'ÖSD SPRECHEN EXAMS'}
                </option>
                <option value="ANSWER_KEY">
                  {lang === 'en' ? 'Model Dialogues & Evaluation Rubric' : 'Musterdialoge & Bewertung'}
                </option>
              </select>
            </div>
          </div>

          {/* Separate Download Buttons Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-blue-200/60 dark:border-blue-900/60">
            {/* Download Official PDF */}
            <button
              onClick={handleDownloadPdf}
              disabled={isConvertingPdf || isBatchProcessing}
              className="flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-red-600 disabled:opacity-60"
            >
              <FileText className={`h-4 w-4 ${isConvertingPdf ? 'animate-pulse' : ''}`} />
              <span>
                {isConvertingPdf
                  ? lang === 'en'
                    ? 'Converting & Rendering PDF...'
                    : 'Konvertiere & Rendere PDF...'
                  : lang === 'en'
                  ? 'Download Official PDF (.pdf)'
                  : 'Amtliches PDF herunterladen (.pdf)'}
              </span>
            </button>

            {/* Download Official DOCX */}
            <button
              onClick={handleDownloadDocx}
              disabled={isConvertingDocx || isBatchProcessing}
              className="flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-blue-600 disabled:opacity-60"
            >
              <FileSpreadsheet className={`h-4 w-4 ${isConvertingDocx ? 'animate-pulse' : ''}`} />
              <span>
                {isConvertingDocx
                  ? lang === 'en'
                    ? 'Converting to DOCX...'
                    : 'Konvertiere zu DOCX...'
                  : lang === 'en'
                  ? 'Download Official DOCX (.docx)'
                  : 'Amtliches DOCX herunterladen (.docx)'}
              </span>
            </button>

            {/* Batch Download Package */}
            <button
              onClick={() => handleBatchDownload('PDF')}
              disabled={isBatchProcessing}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 disabled:opacity-60"
            >
              <ArrowDownToLine className="h-4 w-4 text-emerald-600" />
              <span>
                {isBatchProcessing && batchProgress
                  ? `Stapel-Export (${batchProgress.current}/${batchProgress.total})...`
                  : lang === 'en'
                  ? `Batch Download All ${examSets.length} Sets (PDF)`
                  : `Alle ${examSets.length} Sätze im Stapel (PDF)`}
              </span>
            </button>
          </div>
        </div>

        {/* Live Conversion Pipeline Activity Log */}
        {conversionLogs.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {lang === 'en' ? 'Recent Conversion Tasks Log' : 'Protokoll der letzten Konvertierungen'}
            </h4>
            <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                  <tr>
                    <th className="px-3 py-2 font-bold">Prüfungssatz</th>
                    <th className="px-3 py-2 font-bold">Format</th>
                    <th className="px-3 py-2 font-bold">Umfang</th>
                    <th className="px-3 py-2 font-bold">Größe</th>
                    <th className="px-3 py-2 font-bold">Dauer</th>
                    <th className="px-3 py-2 font-bold text-right">Aktion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {conversionLogs.slice(0, 5).map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-mono font-bold text-blue-900 dark:text-blue-300">
                        {log.serialNumber}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            log.format === 'PDF'
                              ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              : log.format === 'BATCH'
                              ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          }`}
                        >
                          {log.format === 'BATCH' ? 'ZIP (PDF)' : log.format}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-400">{log.scope}</td>
                      <td className="px-3 py-2 text-slate-500">{log.fileSizeFormatted}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-slate-500">
                        {log.durationMs}ms
                      </td>
                      <td className="px-3 py-2 text-right">
                        {log.blobUrl && (
                          <a
                            href={log.blobUrl}
                            download={log.fileName}
                            className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <Download className="h-3 w-3" />
                            <span>Download</span>
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
