import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileDown,
  FileEdit,
  Info,
  MessageSquare,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import { A4LiveExamEditor } from '../components/A4LiveExamEditor';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { useExam } from '../context/ExamContext';
import {
  ExamSet,
  ExportScope,
  isA2ExamSet,
} from '../types/exam';

export const ExamEditorScreen: React.FC = () => {
  const {
    allExamSets,
    selectedExam,
    updateExamSet,
    resetExamSetToDefault,
    createNewExamSet,
    startExam,
    navigateTo,
    settings,
    downloadPdf,
  } = useExam();
  const examSets = allExamSets;
  const lang = settings.appLanguage;

  const [selectedSerial, setSelectedSerial] = useState<string>(
    selectedExam?.serialNumber || examSets[0]?.serialNumber || 'OSD-A1-SP-01'
  );
  const [activeModuleTab, setActiveModuleTab] = useState<
    'A4_LIVE' | 'META' | 'OSD_SPRECHEN' | 'JSON'
  >('A4_LIVE');
  const [activePartIndex, setActivePartIndex] = useState(0);

  const [editingExam, setEditingExam] = useState<ExamSet>(() => {
    const found = examSets.find((e) => e.serialNumber === selectedSerial) || examSets[0];
    return JSON.parse(JSON.stringify(found));
  });

  const [isSaved, setIsSaved] = useState(true);
  const [saveToast, setSaveToast] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportScope] = useState<ExportScope>('FULL_BOOKLET');
  const [copiedJson, setCopiedJson] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [pendingSwitchSerial, setPendingSwitchSerial] = useState<string | null>(null);

  useEffect(() => {
    const current = examSets.find((e) => e.serialNumber === selectedSerial);
    if (current) {
      setEditingExam(JSON.parse(JSON.stringify(current)));
      setJsonText(JSON.stringify(current, null, 2));
      setIsSaved(true);
      setActivePartIndex(0);
    }
  }, [selectedSerial, examSets]);

  useEffect(() => {
    if (activeModuleTab === 'JSON') {
      setJsonText(JSON.stringify(editingExam, null, 2));
    }
  }, [activeModuleTab, editingExam]);

  const markDirty = () => {
    setIsSaved(false);
  };

  const handleSave = () => {
    updateExamSet(editingExam);
    setIsSaved(true);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const executeReset = () => {
    resetExamSetToDefault(editingExam.serialNumber);
    const original = examSets.find((e) => e.serialNumber === editingExam.serialNumber);
    if (original) {
      setEditingExam(JSON.parse(JSON.stringify(original)));
    }
    setIsSaved(true);
    setSaveToast(true);
    setShowResetModal(false);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const handleResetCurrent = () => {
    setShowResetModal(true);
  };

  const handleCreateNew = () => {
    const newExam = createNewExamSet();
    setSelectedSerial(newExam.serialNumber);
    setEditingExam(JSON.parse(JSON.stringify(newExam)));
    setActiveModuleTab('META');
    setIsSaved(true);
  };

  const handleApplyJson = () => {
    try {
      const parsed = JSON.parse(jsonText) as ExamSet;
      if (!parsed.serialNumber || !parsed.title || !parsed.sprechenTeile) {
        throw new Error('Ungültiges Prüfungsformat: serialNumber, title oder sprechenTeile fehlt.');
      }
      setEditingExam(parsed);
      updateExamSet(parsed);
      setJsonError(null);
      setIsSaved(true);
      setSaveToast(true);
      setTimeout(() => setSaveToast(false), 3000);
    } catch (e: any) {
      setJsonError(e.message || 'JSON Parsing-Fehler');
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(editingExam, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  // Helper mutations for SPRECHEN
  const updateSprechenTeil = (
    index: number,
    updates: Partial<typeof editingExam.sprechenTeile[0]>
  ) => {
    markDirty();
    setEditingExam((prev) => {
      const copy = { ...prev };
      copy.sprechenTeile[index] = { ...copy.sprechenTeile[index], ...updates };
      return copy;
    });
  };

  const isA2 = isA2ExamSet(editingExam);

  return (
    <div className="min-h-screen bg-slate-100 pb-28 dark:bg-slate-950 dark:text-slate-100">
      {/* Save Toast Notification */}
      {saveToast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-xl animate-bounce">
          <CheckCircle2 className="h-4 w-4" />
          <span>
            {lang === 'en'
              ? 'Exam changes saved & synchronized successfully!'
              : 'Prüfungsänderungen erfolgreich gespeichert und synchronisiert!'}
          </span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-900 text-white shadow-md">
        <div className="flex h-1 w-full">
          <div className="w-1/3 bg-black" />
          <div className="w-1/3 bg-red-600" />
          <div className="w-1/3 bg-amber-500" />
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('DASHBOARD')}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Back' : 'Zurück'}</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-black text-slate-950 uppercase tracking-wider ${
                    isA2 ? 'bg-cyan-400' : 'bg-amber-500'
                  }`}
                >
                  {isA2 ? 'A2 ZERTIFIKAT PRÜFUNG' : 'A1 ZERTIFIKAT PRÜFUNG'}
                </span>
                <h1 className="text-sm font-extrabold text-white sm:text-base flex items-center gap-1.5">
                  <FileEdit className="h-4 w-4 text-amber-400" />
                  <span>EXAM EDITOR</span>
                </h1>
              </div>
              <p className="line-clamp-1 text-xs text-slate-400">
                {editingExam.serialNumber} &bull; {editingExam.title}
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition shadow-md ${
                !isSaved
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 ring-2 ring-amber-300'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <Save className="h-4 w-4" />
              <span>{isSaved ? 'Gespeichert' : 'Speichern'}</span>
            </button>

            <button
              onClick={() => {
                handleSave();
                startExam(editingExam, isA2 ? 'OSD_A2_SPRECHEN' : 'OSD_SPRECHEN');
              }}
              className="hidden sm:flex items-center gap-1 rounded-xl bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800 transition"
              title="Prüfung jetzt interaktiv im Runner starten"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Prüfung testen</span>
            </button>

            <button
              onClick={() => {
                handleSave();
                setShowExportModal(true);
              }}
              className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition"
              title="A4 PDF / DOCX Druckdialog"
            >
              <Printer className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">A4 Export</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        {/* Prominent Certification Banner */}
        <div className="mb-4 overflow-hidden rounded-2xl border border-blue-900/60 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-4 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-black uppercase tracking-wider text-slate-950 ${
                    isA2 ? 'bg-cyan-400' : 'bg-amber-500'
                  }`}
                >
                  {isA2 ? 'A2 ZERTIFIKAT PRÜFUNG' : 'A1 ZERTIFIKAT PRÜFUNG'}
                </span>
                <span className="text-xs font-semibold text-blue-200">
                  Offizieller Modellprüfungssatz-Editor
                </span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-bold text-white">
                {editingExam.title}
              </h2>
              <p className="text-xs text-slate-300">
                {editingExam.theme} &bull; {editingExam.examBoard}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetCurrent}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                title="Diesen Prüfungssatz auf die Standardinhalte zurücksetzen"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Zurücksetzen</span>
              </button>
              <button
                onClick={() => navigateTo('FORMAT_REPLICATION')}
                className="flex items-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 shadow-sm"
                title="KI-Prüfungsgenerator mit 4:3 Bildern öffnen"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" />
                <span>{lang === 'en' ? 'AI Generator' : 'KI-Generator'}</span>
              </button>
              <button
                onClick={handleCreateNew}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 shadow-sm"
              >
                <Plus className="h-4 w-4" />
                <span>Neuer Prüfungssatz</span>
              </button>
            </div>
          </div>
        </div>

        {/* Exam Selection Carousel */}
        <section className="mb-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            {lang === 'en' ? 'Select Exam to Edit:' : 'Prüfungssatz zum Bearbeiten wählen:'}
          </label>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {examSets.map((set) => {
              const isCurrent = set.serialNumber === selectedSerial;
              return (
                <button
                  key={set.serialNumber}
                  type="button"
                  onClick={() => {
                    if (!isSaved) {
                      setPendingSwitchSerial(set.serialNumber);
                    } else {
                      setSelectedSerial(set.serialNumber);
                    }
                  }}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition shadow-xs ${
                    isCurrent
                      ? 'border-blue-600 bg-blue-900 text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <span className="font-mono text-amber-400">{set.serialNumber}</span>
                  <span className="line-clamp-1 max-w-[140px] text-left font-medium">
                    {set.title.replace('Prüfungssatz', 'Satz')}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section Tabs */}
        <div className="mb-4 flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-2 dark:border-slate-800">
          {[
            {
              id: 'A4_LIVE' as const,
              label: 'A4 Live-Editor (Druckbogen)',
              icon: Eye,
              isSpecial: true,
            },
            { id: 'META' as const, label: 'Metadaten & Info', icon: Info },
            {
              id: 'OSD_SPRECHEN' as const,
              label: `ÖSD Sprechen (${editingExam.sprechenTeile.length} Aufgaben)`,
              icon: MessageSquare,
            },
            { id: 'JSON' as const, label: 'JSON Code', icon: FileDown },
          ].map((tab) => {
            const isActive = activeModuleTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveModuleTab(tab.id);
                  setActivePartIndex(0);
                }}
                className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isActive
                    ? tab.isSpecial
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md ring-2 ring-amber-400 font-extrabold'
                      : 'bg-blue-900 text-white shadow-sm'
                    : tab.isSpecial
                    ? 'border-2 border-amber-400/80 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300 font-bold'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    tab.isSpecial && !isActive ? 'text-amber-600 dark:text-amber-400' : ''
                  }`}
                />
                <span>{tab.label}</span>
                {tab.isSpecial && !isActive && (
                  <span className="rounded bg-amber-200 px-1.5 py-0.2 text-[9px] font-extrabold uppercase text-amber-950 dark:bg-amber-900 dark:text-amber-200">
                    Live
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 0: A4 LIVE EXAM EDITOR */}
        {activeModuleTab === 'A4_LIVE' && (
          <div className="mb-8">
            <A4LiveExamEditor
              exam={editingExam}
              onChange={(updated) => {
                markDirty();
                setEditingExam(updated);
              }}
              onSave={handleSave}
              isSaved={isSaved}
              onPrintPdf={(scope) => {
                handleSave();
                downloadPdf(editingExam, scope);
              }}
              lang={lang}
            />
          </div>
        )}

        {/* TAB 1: METADATA */}
        {activeModuleTab === 'META' && (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Info className="h-4 w-4 text-blue-600" />
              <span>Prüfungs-Stammdaten &amp; Thema</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Seriennummer (Serial Number)
                </label>
                <input
                  type="text"
                  value={editingExam.serialNumber}
                  onChange={(e) => {
                    markDirty();
                    setEditingExam({ ...editingExam, serialNumber: e.target.value });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-bold dark:border-slate-800 dark:bg-slate-800/80"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Prüfungstitel (Exam Title)
                </label>
                <input
                  type="text"
                  value={editingExam.title}
                  onChange={(e) => {
                    markDirty();
                    setEditingExam({ ...editingExam, title: e.target.value });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Untertitel (Subtitle)
                </label>
                <input
                  type="text"
                  value={editingExam.subtitle}
                  onChange={(e) => {
                    markDirty();
                    setEditingExam({ ...editingExam, subtitle: e.target.value });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Prüfungsinstitut (Exam Board)
                </label>
                <input
                  type="text"
                  value={editingExam.examBoard}
                  onChange={(e) => {
                    markDirty();
                    setEditingExam({ ...editingExam, examBoard: e.target.value });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Themenschwerpunkt (Thematic Focus)
                </label>
                <textarea
                  rows={2}
                  value={editingExam.theme}
                  onChange={(e) => {
                    markDirty();
                    setEditingExam({ ...editingExam, theme: e.target.value });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ÖSD SPRECHEN (Speaking) */}
        {activeModuleTab === 'OSD_SPRECHEN' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {editingExam.sprechenTeile.map((teil, idx) => (
                <button
                  key={teil.teilNumber}
                  type="button"
                  onClick={() => setActivePartIndex(idx)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition shadow-xs ${
                    activePartIndex === idx
                      ? 'bg-blue-800 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  Sprechen Teil {teil.teilNumber}
                </button>
              ))}
            </div>

            {(() => {
              const currentTeil = editingExam.sprechenTeile[activePartIndex];
              if (!currentTeil) return null;
              return (
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                  <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                    <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 uppercase">
                      Sprechen &bull; Teil {currentTeil.teilNumber}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {currentTeil.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Titel
                      </label>
                      <input
                        type="text"
                        value={currentTeil.title}
                        onChange={(e) =>
                          updateSprechenTeil(activePartIndex, { title: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Anweisung
                      </label>
                      <input
                        type="text"
                        value={currentTeil.instruction}
                        onChange={(e) =>
                          updateSprechenTeil(activePartIndex, { instruction: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Aufgabenstellung / Leitfaden
                    </label>
                    <textarea
                      rows={3}
                      value={currentTeil.promptContent}
                      onChange={(e) =>
                        updateSprechenTeil(activePartIndex, { promptContent: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Stichpunkte / Leitfragen (Semikolon-getrennt)
                    </label>
                    <input
                      type="text"
                      value={currentTeil.bulletPoints.join('; ')}
                      onChange={(e) =>
                        updateSprechenTeil(activePartIndex, {
                          bulletPoints: e.target.value.split(';').map((s) => s.trim()).filter(Boolean),
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Beispieldialog / Musterrede
                    </label>
                    <textarea
                      rows={5}
                      value={currentTeil.sampleDialogueOrSpeech}
                      onChange={(e) =>
                        updateSprechenTeil(activePartIndex, {
                          sampleDialogueOrSpeech: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-800/80"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Englische Übersetzung (English Translation)
                    </label>
                    <textarea
                      rows={5}
                      value={currentTeil.sampleDialogueOrSpeechEn || ''}
                      onChange={(e) =>
                        updateSprechenTeil(activePartIndex, {
                          sampleDialogueOrSpeechEn: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs italic leading-relaxed dark:border-slate-800 dark:bg-slate-800/80"
                    />
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 6: JSON RAW CODE */}
        {activeModuleTab === 'JSON' && (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Direkter JSON Code-Editor &bull; {editingExam.serialNumber}
                </h3>
                <p className="text-xs text-slate-500">
                  Sie können den vollständigen Prüfungssatz als JSON kopieren oder neues JSON einfügen.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCopyJson}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {copiedJson ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copiedJson ? 'Kopiert!' : 'Kopieren'}</span>
                </button>
                <button
                  onClick={handleApplyJson}
                  className="flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
                >
                  <Upload className="h-4 w-4" />
                  <span>JSON anwenden</span>
                </button>
              </div>
            </div>

            {jsonError && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{jsonError}</span>
              </div>
            )}

            <textarea
              rows={18}
              value={jsonText}
              onChange={(e) => {
                setJsonText(e.target.value);
                markDirty();
              }}
              className="w-full font-mono text-xs leading-normal rounded-xl border border-slate-300 bg-slate-950 p-4 text-emerald-400 dark:border-slate-700"
              spellCheck={false}
            />
          </div>
        )}
      </main>

      {/* Export / Print Dialog */}
      {showExportModal && (
        <DownloadExamDialog
          examSet={editingExam}
          initialScope={exportScope}
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                <RotateCcw className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">
                {lang === 'en' ? 'Reset Exam to Default?' : 'Prüfungssatz zurücksetzen?'}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'en'
                ? `Reset "${editingExam.title}" to original ÖSD ${isA2 ? 'A2' : 'A1'} default content? All custom edits will be reverted.`
                : `Möchten Sie "${editingExam.title}" auf den ursprünglichen ÖSD-Modellinhalt zurücksetzen? Alle individuellen Änderungen gehen verloren.`}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setShowResetModal(false)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {lang === 'en' ? 'Cancel' : 'Abbrechen'}
              </button>
              <button
                onClick={executeReset}
                className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-red-700"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{lang === 'en' ? 'Yes, Reset' : 'Ja, zurücksetzen'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unsaved Changes Confirmation Modal */}
      {pendingSwitchSerial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                <AlertCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">
                {lang === 'en' ? 'Discard Unsaved Changes?' : 'Ungespeicherte Änderungen verwerfen?'}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'en'
                ? `You have unsaved changes in "${editingExam.title}". Switching to another exam will discard them unless saved first.`
                : `Sie haben ungespeicherte Änderungen in "${editingExam.title}". Wenn Sie wechseln, gehen diese verloren.`}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setPendingSwitchSerial(null)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {lang === 'en' ? 'Stay & Save' : 'Hier bleiben & speichern'}
              </button>
              <button
                onClick={() => {
                  setSelectedSerial(pendingSwitchSerial);
                  setPendingSwitchSerial(null);
                  setIsSaved(true);
                }}
                className="flex items-center gap-1.5 rounded-lg bg-blue-800 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-blue-900"
              >
                <span>{lang === 'en' ? 'Discard & Switch' : 'Verwerfen & wechseln'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
