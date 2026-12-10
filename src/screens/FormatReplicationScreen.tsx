import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  FileEdit,
  FileText,
  Image as ImageIcon,
  Loader2,
  Play,
  Printer,
  RefreshCw,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  OsdAnswerSectionCard,
  OsdQuestionPaperHeader,
  OsdQuestionTaskBody,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { SPRECHEN_TIMING } from '../data/sprechenSpec';
import { GeneratorVisualMode } from '../services/geminiService';
import { preloadSingleOsdImage } from '../services/osdImageCache';
import {
  compressUploadedPhotoTo4x3,
  SCENE_PHOTO_LIBRARY,
} from '../services/osdVisualEngine';
import { ExamSet } from '../types/exam';

interface ExamPreset {
  id: string;
  labelEn: string;
  labelDe: string;
  prompt: string;
}

const A1_EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'travel_hotel',
    labelEn: 'Reisen & Hotel',
    labelDe: 'Reisen & Hotel',
    prompt:
      'Reisen, Urlaub, Hotelzimmer reservieren, am Bahnhof eine Fahrkarte kaufen und nach dem Weg fragen.',
  },
  {
    id: 'doctor_health',
    labelEn: 'Arzt & Apotheke',
    labelDe: 'Arzt & Apotheke',
    prompt:
      'Gesundheit, beim Arzt einen Termin machen, über Halsschmerzen sprechen und Medikamente in der Apotheke holen.',
  },
  {
    id: 'restaurant_cafe',
    labelEn: 'Restaurant & Café',
    labelDe: 'Restaurant & Café',
    prompt:
      'Essen und Trinken, im Café Kuchen und Kaffee bestellen, einen Tisch im Restaurant reservieren und die Rechnung bezahlen.',
  },
  {
    id: 'shopping_market',
    labelEn: 'Einkaufen & Supermarkt',
    labelDe: 'Einkaufen & Supermarkt',
    prompt:
      'Lebensmittel auf dem Markt oder im Supermarkt einkaufen, Preise fragen, Kleidung anprobieren und mit Karte bezahlen.',
  },
  {
    id: 'home_neighbors',
    labelEn: 'Wohnung & Nachbarn',
    labelDe: 'Wohnung & Nachbarn',
    prompt:
      'Neue Wohnung einrichten, Möbel kaufen, Nachbarn kennenlernen und zusammen in der Küche kochen.',
  },
  {
    id: 'leisure_sport',
    labelEn: 'Freizeit, Sport & Kino',
    labelDe: 'Freizeit, Sport & Kino',
    prompt:
      'Am Wochenende Sport im Park treiben, ins Kino gehen, Freunde einladen und gemeinsam etwas planen.',
  },
];

export const FormatReplicationScreen: React.FC = () => {
  const {
    osdExamSets,
    generateAiExamSet,
    addExamSet,
    updateExamSet,
    selectExam,
    startExam,
    navigateTo,
    downloadDirectPdf,
    downloadDocx,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    settings,
  } = useExam();

  const lang = settings.appLanguage;

  const [themePrompt, setThemePrompt] = useState(
    'Alltag in Deutschland: Im Café bestellen, gemeinsam kochen und am Wochenende einen Ausflug mit Freunden machen.'
  );
  const [visualMode, setVisualMode] = useState<GeneratorVisualMode>('AI_ILLUSTRATED');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [draftExam, setDraftExam] = useState<ExamSet | null>(null);
  const [isSavedToLibrary, setIsSavedToLibrary] = useState(false);
  const [previewTab, setPreviewTab] = useState<'QUESTIONS' | 'ANSWERS'>('QUESTIONS');
  const [showEnPrompts, setShowEnPrompts] = useState<Record<number, boolean>>({});
  const [showEnAnswers, setShowEnAnswers] = useState<Record<number, boolean>>({});
  const [swappingSlot, setSwappingSlot] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!themePrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setGenError(null);
    setIsSavedToLibrary(false);
    try {
      const generated = await generateAiExamSet(themePrompt.trim(), visualMode);
      setDraftExam(generated);
      setPreviewTab('QUESTIONS');
    } catch (err: any) {
      setGenError(
        err?.message ||
          (lang === 'en'
            ? 'Exam generation failed. Please try again.'
            : 'Prüfungserstellung fehlgeschlagen. Bitte erneut versuchen.')
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const applyDraftMutation = (updated: ExamSet) => {
    setDraftExam(updated);
    if (isSavedToLibrary) {
      updateExamSet(updated);
    }
  };

  const handleSwapPhoto = async (
    teilIndex: number,
    imageIndex: number,
    newImageUrl: string
  ) => {
    if (!draftExam) return;
    const slotKey = `${teilIndex}-${imageIndex}`;
    setSwappingSlot(slotKey);
    try {
      await preloadSingleOsdImage(newImageUrl);
      const copy: ExamSet = JSON.parse(JSON.stringify(draftExam));
      const teil = copy.sprechenTeile[teilIndex];
      if (teil?.images?.[imageIndex]) {
        teil.images[imageIndex].imageUrl = newImageUrl;
        applyDraftMutation(copy);
      }
    } finally {
      setSwappingSlot(null);
    }
  };

  const handleUploadCustomPhoto = async (
    teilIndex: number,
    imageIndex: number,
    file?: File
  ) => {
    if (!file || !draftExam) return;
    const slotKey = `${teilIndex}-${imageIndex}`;
    setSwappingSlot(slotKey);
    try {
      const dataUrl = await compressUploadedPhotoTo4x3(file);
      await handleSwapPhoto(teilIndex, imageIndex, dataUrl);
    } catch (e: any) {
      setGenError(e?.message || 'Could not process uploaded photo.');
    } finally {
      setSwappingSlot(null);
    }
  };

  const handleSaveToSets = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
  };

  const handleOpenInEditor = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
    selectExam(draftExam);
    navigateTo('EXAM_EDITOR');
  };

  const handleStartSpeaking = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
    startExam(draftExam, 'OSD_SPRECHEN');
  };

  const nextSetNum = osdExamSets.length + 1;

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={lang === 'en' ? 'AI Exam Generator Engine' : 'KI-Prüfungsgenerator'}
        subtitle={
          lang === 'en'
            ? 'Create New ÖSD A1 Sprechen Sets with 4:3 Visuals'
            : 'Neue ÖSD A1 Sprechen-Sätze mit 4:3 Bildern erstellen'
        }
        showBack
      />

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 space-y-5">
        {/* Hero Banner */}
        <section className="rounded-2xl border border-blue-900/50 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
              AI EXAM ENGINE
            </span>
            <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-200">
              {lang === 'en'
                ? `Matches Set 1–20 A4 Format • Next: Set ${nextSetNum}`
                : `Wie Satz 1–20 A4-Format • Nächster: Satz ${nextSetNum}`}
            </span>
          </div>
          <h2 className="mt-2 flex items-center gap-2 text-lg font-extrabold sm:text-2xl">
            <Sparkles className="h-5 w-5 text-amber-400 shrink-0" />
            <span>
              {lang === 'en'
                ? 'AI ÖSD A1 Exam & 4:3 Photo Generator'
                : 'KI-Generator für ÖSD A1 Prüfungen & 4:3 Bilder'}
            </span>
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            {lang === 'en'
              ? 'Generate complete Set-1-structured exams (Aufgabe 1 Topic Bubbles, Aufgabe 2 three rectangular 4:3 picture cards, Aufgabe 3 roleplay scene, separated A4 question sheets & model dialogues). Ready for live practice, A4 PDF, and DOCX export.'
              : 'Erstellen Sie komplette Prüfungssätze nach Satz-1-Struktur (Aufgabe 1 Themenblasen, Aufgabe 2 drei 4:3-Bildkarten, Aufgabe 3 Rollenspiel-Bild, getrennte A4-Aufgabenbögen & Musterlösungen).'}
          </p>
        </section>

        {/* Generator Control Panel */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Quick A1 Exam Theme Presets' : 'Schnellvorlagen für Prüfungsthemen'}
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {A1_EXAM_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setThemePrompt(preset.prompt)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {lang === 'en' ? preset.labelEn : preset.labelDe}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div>
            <label
              htmlFor="exam-theme-prompt"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              {lang === 'en'
                ? 'Exam Theme & Everyday Situations (German or English)'
                : 'Prüfungsthema & Alltagssituationen'}
            </label>
            <textarea
              id="exam-theme-prompt"
              value={themePrompt}
              onChange={(e) => setThemePrompt(e.target.value)}
              rows={3}
              placeholder={
                lang === 'en'
                  ? 'Describe the A1 topic, places, and everyday dialogues you want in this exam set...'
                  : 'Beschreiben Sie das A1-Thema, Orte und Alltagssituationen für den Prüfungssatz...'
              }
              className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {/* Visual Generation Engine Mode */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Exam Photo & Visual Mode (4:3 Rectangular Cards)'
                : 'Bild- & Foto-Modus für Aufgaben 1–3 (4:3 Format)'}
            </label>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setVisualMode('AI_ILLUSTRATED')}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  visualMode === 'AI_ILLUSTRATED'
                    ? 'border-blue-700 bg-blue-50/80 ring-2 ring-amber-400 dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'AI Custom 4:3 Scene Visuals (Any Topic)'
                      : 'KI-Szenengrafiken im 4:3-Format (Jedes Thema)'}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Draws 4 custom spoiler-free 4:3 exam illustrations matching your prompt plus crisp Aufgabe 1 bubbles.'
                      : 'Erstellt 4 maßgeschneiderte 4:3-Prüfungsszenen passend zum Thema plus Aufgabe-1-Themenblasen.'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setVisualMode('SMART_PHOTOS')}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  visualMode === 'SMART_PHOTOS'
                    ? 'border-blue-700 bg-blue-50/80 ring-2 ring-amber-400 dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <ImageIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'Curated 4:3 Real Photos (Smart Match)'
                      : 'Echte 4:3-Prüfungsfotos (Smart-Auswahl)'}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Smart-selects 3 matching photographic 4:3 lifestyle scenes from the studio library and aligns all answers.'
                      : 'Wählt 3 passende reale 4:3-Alltagsfotos aus der Bibliothek und stimmt die Musterlösungen darauf ab.'}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {genError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
              <div className="flex-1 leading-relaxed">{genError}</div>
            </div>
          )}

          {/* Generate CTA */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!themePrompt.trim() || isGenerating}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-black text-slate-950 shadow-md transition hover:bg-amber-400 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>
                  {lang === 'en'
                    ? 'Generating Complete Exam Set & 4:3 Visuals...'
                    : 'Prüfungssatz & 4:3-Bilder werden erstellt...'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>
                  {draftExam
                    ? lang === 'en'
                      ? 'Regenerate Exam Set & Photos'
                      : 'Prüfungssatz & Fotos neu generieren'
                    : lang === 'en'
                    ? `Generate ÖSD Exam Set ${nextSetNum}`
                    : `ÖSD Prüfungssatz ${nextSetNum} generieren`}
                </span>
              </>
            )}
          </button>
        </section>

        {/* Generated Exam Preview & Studio */}
        {draftExam && (
          <section className="space-y-5">
            {/* Action Toolbar for Generated Set */}
            <div className="rounded-2xl border-2 border-amber-400 bg-white p-4 shadow-md dark:border-amber-500/70 dark:bg-slate-900">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-blue-950 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400">
                      {draftExam.serialNumber}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isSavedToLibrary
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {isSavedToLibrary
                        ? lang === 'en'
                          ? 'Saved to Exam Library'
                          : 'In Prüfungssätzen gespeichert'
                        : lang === 'en'
                        ? 'Generated Draft — Ready to Save'
                        : 'Entwurf bereit zum Speichern'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
                    {draftExam.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{draftExam.theme}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSaveToSets}
                    disabled={isSavedToLibrary}
                    className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-xs transition ${
                      isSavedToLibrary
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {isSavedToLibrary ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{lang === 'en' ? 'Saved' : 'Gespeichert'}</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'en' ? 'Save to Exam Sets' : 'Zu Prüfungssätzen speichern'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenInEditor}
                    className="flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'A4 Editor' : 'A4 Editor'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartSpeaking}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{lang === 'en' ? 'Practice' : 'Starten'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadDirectPdf(draftExam, 'OSD_SPRECHEN')}
                    className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadDocx(draftExam, 'OSD_SPRECHEN')}
                    className="flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-300"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>DOCX</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Generated 4:3 Photos Customization Studio */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <ImageIcon className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                    <span>
                      {lang === 'en'
                        ? 'Exam 4:3 Visuals Studio (Swap or Upload Custom Photo)'
                        : '4:3-Prüfungsbilder (Tauschen oder eigenes Foto hochladen)'}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'en'
                      ? 'All visuals automatically fit rectangular 4:3 card frames and export cleanly to A4 PDF & DOCX.'
                      : 'Alle Bilder passen exakt ins 4:3-Rechteckformat und werden direkt in das A4-PDF übernommen.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Regenerate All' : 'Alle neu generieren'}</span>
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    teilIdx: 1,
                    imgIdx: 0,
                    label: 'Aufgabe 2 · Bild 1',
                    imageUrl: draftExam.sprechenTeile[1]?.images?.[0]?.imageUrl || '',
                  },
                  {
                    teilIdx: 1,
                    imgIdx: 1,
                    label: 'Aufgabe 2 · Bild 2',
                    imageUrl: draftExam.sprechenTeile[1]?.images?.[1]?.imageUrl || '',
                  },
                  {
                    teilIdx: 1,
                    imgIdx: 2,
                    label: 'Aufgabe 2 · Bild 3',
                    imageUrl: draftExam.sprechenTeile[1]?.images?.[2]?.imageUrl || '',
                  },
                  {
                    teilIdx: 2,
                    imgIdx: 0,
                    label: 'Aufgabe 3 · Rollenspiel',
                    imageUrl: draftExam.sprechenTeile[2]?.images?.[0]?.imageUrl || '',
                  },
                ].map((slot) => {
                  const slotKey = `${slot.teilIdx}-${slot.imgIdx}`;
                  const isBusy = swappingSlot === slotKey;
                  const currentLibMatch = SCENE_PHOTO_LIBRARY.find(
                    (p) => p.imageUrl === slot.imageUrl
                  );

                  return (
                    <div
                      key={slotKey}
                      className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        {slot.label}
                      </span>
                      <div className="mt-2 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700">
                        {isBusy ? (
                          <div className="flex h-full w-full items-center justify-center">
                            <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                          </div>
                        ) : slot.imageUrl ? (
                          <img
                            src={slot.imageUrl}
                            alt={slot.label}
                            className="h-full w-full object-contain"
                          />
                        ) : null}
                      </div>

                      <select
                        aria-label={`Select photo for ${slot.label}`}
                        value={currentLibMatch?.id || ''}
                        onChange={(e) => {
                          const found = SCENE_PHOTO_LIBRARY.find((p) => p.id === e.target.value);
                          if (found) {
                            void handleSwapPhoto(slot.teilIdx, slot.imgIdx, found.imageUrl);
                          }
                        }}
                        className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <option value="">
                          {lang === 'en' ? '— Custom / AI Photo —' : '— KI / Eigenes Bild —'}
                        </option>
                        {SCENE_PHOTO_LIBRARY.map((lib) => (
                          <option key={lib.id} value={lib.id}>
                            {lib.titleDe}
                          </option>
                        ))}
                      </select>

                      <label className="mt-2 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                        <Upload className="h-3 w-3" />
                        <span>{lang === 'en' ? 'Upload 4:3 Photo' : 'Foto hochladen'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            void handleUploadCustomPhoto(slot.teilIdx, slot.imgIdx, file);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Strict Question vs Answers Preview Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white p-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewTab('QUESTIONS')}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    previewTab === 'QUESTIONS'
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'en'
                      ? 'A4 Question Sheets (No Answers)'
                      : 'A4 Aufgabenbogen (Ohne Antworten)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('ANSWERS')}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    previewTab === 'ANSWERS'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'en'
                      ? 'Model Solutions & Dialogues (Separate)'
                      : 'Musterlösungen & Dialoge (Getrennt)'}
                  </span>
                </button>
              </div>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {SPRECHEN_TIMING.osdCode}
              </span>
            </div>

            {previewTab === 'QUESTIONS' ? (
              <div className="space-y-6">
                {draftExam.sprechenTeile.map((teil) => (
                  <article
                    key={teil.teilNumber}
                    className="a4-sheet mx-auto w-full max-w-[210mm] sm:min-h-[297mm] rounded-xl border border-slate-300 bg-white p-5 sm:p-[14mm] shadow-md dark:border-slate-700 dark:bg-slate-900 flex flex-col justify-between"
                  >
                    <div>
                      <OsdQuestionPaperHeader
                        rightTopLabel={
                          teil.teilNumber === 1
                            ? 'insgesamt ca. 10 Minuten, max. 25 Punkte'
                            : 'insgesamt ca. 10 Minuten'
                        }
                      />
                      <OsdQuestionTaskBody
                        teil={teil}
                        lang={lang}
                        showEnglish={Boolean(showEnPrompts[teil.teilNumber])}
                        onToggleEnglish={() =>
                          setShowEnPrompts((prev) => ({
                            ...prev,
                            [teil.teilNumber]: !prev[teil.teilNumber],
                          }))
                        }
                      />
                    </div>
                    <div className="mt-6 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        {SPRECHEN_TIMING.versionCode} &middot; {draftExam.serialNumber}
                      </span>
                      <span>Aufgabe {teil.teilNumber} &middot; A4 Aufgabenbogen</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {draftExam.sprechenTeile.map((teil) => {
                  const trackId = `draft_${draftExam.serialNumber}_t${teil.teilNumber}`;
                  const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
                  return (
                    <OsdAnswerSectionCard
                      key={teil.teilNumber}
                      teil={teil}
                      lang={lang}
                      showEnglish={Boolean(showEnAnswers[teil.teilNumber])}
                      onToggleEnglish={() =>
                        setShowEnAnswers((prev) => ({
                          ...prev,
                          [teil.teilNumber]: !prev[teil.teilNumber],
                        }))
                      }
                      isPlaying={isPlayingThis}
                      onToggleAudio={() => {
                        if (isPlayingThis) {
                          stopAudio();
                        } else {
                          playAudio(trackId, teil.sampleDialogueOrSpeech);
                        }
                      }}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
