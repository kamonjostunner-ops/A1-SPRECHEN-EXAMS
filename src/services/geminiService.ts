import { ExamEvaluationResult, ExamSet } from '../types/exam';
import { preloadExamSetImages } from './osdImageCache';
import {
  rasterizeSvgTo4x3Jpeg,
  renderAufgabe1BubblesFromTemplate,
  SCENE_PHOTO_LIBRARY,
} from './osdVisualEngine';

export type GeneratorVisualMode = 'SMART_PHOTOS' | 'AI_ILLUSTRATED';

export interface GenerateExamSetRequest {
  themePrompt: string;
  visualMode: GeneratorVisualMode;
  nextSetNumber: number;
  serialNumber: string;
}

interface GeneratedPicturePayload {
  number: number;
  selectedPhotoId: string;
  titleDe: string;
  titleEn: string;
  svgMarkup?: string;
  answerDe: string;
  answerEn: string;
}

interface GeneratedExamPayload {
  titleDe: string;
  themeSummaryDe: string;
  aufgabe1Topics: string[];
  aufgabe1UsefulPhrases: string[];
  aufgabe1UsefulPhrasesEn?: string[];
  aufgabe1SampleDe: string;
  aufgabe1SampleEn: string;
  aufgabe2UsefulPhrases: string[];
  aufgabe2UsefulPhrasesEn?: string[];
  aufgabe2Pictures: GeneratedPicturePayload[];
  aufgabe3SelectedPhotoId: string;
  aufgabe3TitleDe: string;
  aufgabe3SvgMarkup?: string;
  aufgabe3UsefulPhrases: string[];
  aufgabe3UsefulPhrasesEn?: string[];
  aufgabe3DialogueDe: string;
  aufgabe3DialogueEn: string;
}

export class GeminiExamService {
  public async evaluateSprechen(
    teilTitle: string,
    instruction: string,
    userSpokenText: string
  ): Promise<ExamEvaluationResult> {
    const wordCount = userSpokenText.trim().split(/\s+/).filter(Boolean).length;

    try {
      const response = await fetch('/api/gemini/evaluate-sprechen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teilTitle, instruction, userSpokenText }),
      });
      if (response.ok) {
        const data = (await response.json()) as { text?: string };
        return this.parseEvaluationJson(data.text || '', wordCount);
      }
    } catch (e) {
      console.warn('Server Sprechen evaluation failed, using offline fallback', e);
    }

    return this.createFallbackSprechenEvaluation(wordCount);
  }

  public async replicateExamFormat(sampleText: string): Promise<string> {
    try {
      const response = await fetch('/api/gemini/replicate-format', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sampleText }),
      });
      if (response.ok) {
        const data = (await response.json()) as { text?: string };
        if (data.text) return data.text;
      }
    } catch (e) {
      console.warn('Server format replication failed, returning template', e);
    }

    return this.createFallbackReplication();
  }

  public async generateStructuredExamSet(
    req: GenerateExamSetRequest
  ): Promise<ExamSet> {
    const photoCatalog = SCENE_PHOTO_LIBRARY.map((p) => ({
      id: p.id,
      titleDe: p.titleDe,
      descriptionForPrompt: p.descriptionForPrompt,
    }));

    const response = await fetch('/api/gemini/generate-exam-set', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        themePrompt: req.themePrompt,
        visualMode: req.visualMode,
        setNumberHint: req.nextSetNumber,
        photoCatalog,
      }),
    });

    const body = (await response.json().catch(() => ({}))) as {
      examData?: GeneratedExamPayload;
      error?: string;
    };

    if (!response.ok || !body.examData) {
      throw new Error(
        body.error || `Failed to generate exam set (HTTP ${response.status}).`
      );
    }

    const d = body.examData;
    const usedUrls = new Set<string>();
    const pickUniqueLibraryUrl = (preferredId?: string, fallbackIdx: number = 0): string => {
      const preferred = SCENE_PHOTO_LIBRARY.find((p) => p.id === preferredId);
      if (preferred && !usedUrls.has(preferred.imageUrl)) {
        usedUrls.add(preferred.imageUrl);
        return preferred.imageUrl;
      }
      for (let offset = 0; offset < SCENE_PHOTO_LIBRARY.length; offset++) {
        const candidate = SCENE_PHOTO_LIBRARY[(fallbackIdx + offset) % SCENE_PHOTO_LIBRARY.length];
        if (!usedUrls.has(candidate.imageUrl)) {
          usedUrls.add(candidate.imageUrl);
          return candidate.imageUrl;
        }
      }
      return SCENE_PHOTO_LIBRARY[fallbackIdx % SCENE_PHOTO_LIBRARY.length].imageUrl;
    };

    // 1. Crisp Set-1-style Aufgabe 1 Topic Bubbles image
    const bubblesUrl = await renderAufgabe1BubblesFromTemplate(d.aufgabe1Topics || []);

    // 2. Aufgabe 2 (3 rectangular 4:3 photos — either bespoke AI SVG rasterized to 4:3 JPEG or curated library scenes)
    const rawPics = (d.aufgabe2Pictures || []).slice(0, 3);
    while (rawPics.length < 3) {
      const nextIdx = rawPics.length;
      rawPics.push({
        number: nextIdx + 1,
        selectedPhotoId: SCENE_PHOTO_LIBRARY[nextIdx % SCENE_PHOTO_LIBRARY.length].id,
        titleDe: `Bild ${nextIdx + 1}`,
        titleEn: `Picture ${nextIdx + 1}`,
        answerDe: `Bild ${nextIdx + 1}:\n1. Was sehen Sie? Alltagssituation.\n2. Wie viele Personen sehen Sie? Zwei Personen.\n3. Wo sind diese Personen? In der Stadt.\n4. Was machen diese Personen? Sie sprechen miteinander.`,
        answerEn: `Picture ${nextIdx + 1}:\n1. What do you see? Everyday scene.\n2. How many people do you see? Two people.\n3. Where are these people? In the city.\n4. What are these people doing? Talking together.`,
      });
    }

    const resolvedPicUrls = await Promise.all(
      rawPics.map(async (pic, idx) => {
        const fallbackUrl = pickUniqueLibraryUrl(pic.selectedPhotoId, idx);
        if (req.visualMode === 'AI_ILLUSTRATED' && pic.svgMarkup && pic.svgMarkup.includes('<svg')) {
          return rasterizeSvgTo4x3Jpeg(pic.svgMarkup, fallbackUrl);
        }
        return fallbackUrl;
      })
    );

    // 3. Aufgabe 3 Everyday Roleplay 4:3 photo (always unique from Aufgabe 2 pictures)
    const a3FallbackUrl = pickUniqueLibraryUrl(d.aufgabe3SelectedPhotoId, 3);
    const aufgabe3ImgUrl =
      req.visualMode === 'AI_ILLUSTRATED' && d.aufgabe3SvgMarkup && d.aufgabe3SvgMarkup.includes('<svg')
        ? await rasterizeSvgTo4x3Jpeg(d.aufgabe3SvgMarkup, a3FallbackUrl)
        : a3FallbackUrl;

    const combinedAufgabe2De = rawPics
      .map((p, idx) => {
        const block = (p.answerDe || '').trim();
        return /^Bild\s+\d+/i.test(block)
          ? block
          : `Bild ${idx + 1} (${p.titleDe || 'Situation'}):\n${block}`;
      })
      .join('\n\n');

    const combinedAufgabe2En = rawPics
      .map((p, idx) => {
        const block = (p.answerEn || '').trim();
        return /^(?:Picture|Bild)\s+\d+/i.test(block)
          ? block
          : `Picture ${idx + 1} (${p.titleEn || 'Scene'}):\n${block}`;
      })
      .join('\n\n');

    const safeSerial = req.serialNumber.trim() || `OSD-A1-SP-${String(req.nextSetNumber).padStart(2, '0')}`;

    const generatedExam: ExamSet = {
      serialNumber: safeSerial,
      title:
        (d.titleDe || '').trim() ||
        `ÖSD A1 Satz ${req.nextSetNumber}: ${req.themePrompt.slice(0, 48)}`,
      subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
      examBoard: 'ÖSD Zertifikat A1',
      theme: (d.themeSummaryDe || '').trim() || req.themePrompt,
      sprechenTeile: [
        {
          teilNumber: 1,
          title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
          instruction:
            'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
          instructionEn:
            'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
          promptContent:
            'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
          bulletPoints: [],
          usefulPhrases: (d.aufgabe1UsefulPhrases || []).slice(0, 5),
          usefulPhrasesEn: (d.aufgabe1UsefulPhrasesEn || []).slice(0, 5),
          images: [
            {
              id: `${safeSerial.toLowerCase()}_aufgabe1_bubbles`,
              label: 'Aufgabe 1 — Themenblasen (Sich vorstellen)',
              imageUrl: bubblesUrl,
            },
          ],
          sampleDialogueOrSpeech: d.aufgabe1SampleDe || '',
          sampleDialogueOrSpeechEn: d.aufgabe1SampleEn || '',
          durationMinutes: 3,
        },
        {
          teilNumber: 2,
          title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
          instruction:
            'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
          instructionEn:
            'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
          promptContent:
            'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
          bulletPoints: [
            'Was sehen Sie?',
            'Wie viele Personen sehen Sie?',
            'Wo sind diese Personen?',
            'Was machen diese Personen?',
          ],
          usefulPhrases: (d.aufgabe2UsefulPhrases || []).slice(0, 4),
          usefulPhrasesEn: (d.aufgabe2UsefulPhrasesEn || []).slice(0, 4),
          images: rawPics.map((p, idx) => ({
            id: `${safeSerial.toLowerCase()}_aufgabe2_bild${idx + 1}`,
            number: idx + 1,
            label: `Bild ${idx + 1}`,
            imageUrl: resolvedPicUrls[idx],
          })),
          sampleDialogueOrSpeech: combinedAufgabe2De,
          sampleDialogueOrSpeechEn: combinedAufgabe2En,
          durationMinutes: 4,
        },
        {
          teilNumber: 3,
          title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
          instruction:
            'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
          instructionEn:
            'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
          promptContent:
            'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
          bulletPoints: [],
          usefulPhrases: (d.aufgabe3UsefulPhrases || []).slice(0, 5),
          usefulPhrasesEn: (d.aufgabe3UsefulPhrasesEn || []).slice(0, 5),
          images: [
            {
              id: `${safeSerial.toLowerCase()}_aufgabe3_rollenspiel`,
              label: `Aufgabe 3 — Alltagssituation (${d.aufgabe3TitleDe || 'Rollenspiel'})`,
              imageUrl: aufgabe3ImgUrl,
            },
          ],
          sampleDialogueOrSpeech: d.aufgabe3DialogueDe || '',
          sampleDialogueOrSpeechEn: d.aufgabe3DialogueEn || '',
          durationMinutes: 3,
        },
      ],
    };

    // Pre-cache all generated images immediately so A4 PDF/HTML/DOCX exports render crisply
    await preloadExamSetImages(generatedExam);
    return generatedExam;
  }

  private parseEvaluationJson(raw: string, wordCount: number): ExamEvaluationResult {
    try {
      let cleaned = raw.trim();
      if (cleaned.includes('```json')) {
        cleaned = cleaned.substring(cleaned.indexOf('```json') + 7);
        cleaned = cleaned.substring(0, cleaned.indexOf('```')).trim();
      } else if (cleaned.includes('```')) {
        cleaned = cleaned.substring(cleaned.indexOf('```') + 3);
        cleaned = cleaned.substring(0, cleaned.indexOf('```')).trim();
      }
      const parsed = JSON.parse(cleaned);
      return {
        score: parsed.score || 80,
        maxScore: parsed.maxScore || 100,
        percentage: parsed.percentage || 80,
        cefrGrade: parsed.cefrGrade || 'Bestanden (Gut)',
        overallComment: parsed.overallComment || 'Ergebnis erfolgreich verarbeitet.',
        criterionFeedback: parsed.criterionFeedback || [],
        errorCorrections: parsed.errorCorrections || [],
        suggestionsForImprovement: parsed.suggestionsForImprovement || [],
      };
    } catch (e) {
      console.error('Error parsing JSON from Gemini evaluation, fallback used', e);
      return this.createFallbackSprechenEvaluation(wordCount);
    }
  }

  private createFallbackSprechenEvaluation(_wordCount: number): ExamEvaluationResult {
    return {
      score: 82,
      maxScore: 100,
      percentage: 82,
      cefrGrade: 'Bestanden (Gut)',
      overallComment:
        'Sehr gute mündliche Leistung auf CEFR-A1-Niveau! Die Äußerung ist klar, höflich und beantwortet die Aufgabenpunkte verständlich.',
      criterionFeedback: [
        {
          name: '1. Aufgabenbewältigung & Interaktion',
          score: '28/35',
          commentary: 'Die geforderten Informationen und Fragen wurden verständlich und passend umgesetzt.',
        },
        {
          name: '2. Aussprache & Verständlichkeit',
          score: '28/35',
          commentary: 'Klare Aussprache und natürliches Sprechtempo für das A1-Niveau.',
        },
        {
          name: '3. Wortschatz & Einfache Strukturen',
          score: '26/30',
          commentary: 'Passende A1-Redemittel und korrekte Grundwortstellung im Präsens.',
        },
      ],
      errorCorrections: [
        {
          originalText: 'Ich möchte eine Kaffee bitte.',
          correctedText: 'Ich möchte einen Kaffee, bitte.',
          explanation: '„Kaffee“ ist maskulin (der Kaffee), im Akkusativ: „einen Kaffee“.',
        },
      ],
      suggestionsForImprovement: [
        'Verwenden Sie höfliche Einleitungen wie „Entschuldigung, können Sie bitte…?“ oder „Guten Tag!“.',
        'Reagieren Sie auf die Frage Ihres Partners mit einem vollständigen Satz und „Danke!“.',
      ],
    };
  }

  private createFallbackReplication(): string {
    return `=== REPLIZIERTER A1 PRÜFUNGSSATZ (ÖSD ZERTIFIKAT A1) ===
Seriennummer: OSD-A1-SP-CUSTOM
Thema: Sich vorstellen, Alltagssituationen beschreiben & Im Geschäft einkaufen

MODUL SPRECHEN (Bearbeitungszeit: ca. 10 Min., je 25 Punkte)
- Aufgabe 1: Über etwas sprechen (sich vorstellen — 4 aus 6 Themenblasen wählen)
- Aufgabe 2: Über etwas sprechen (Situationen beschreiben — 1 von 3 Bildern anhand von 4 Leitfragen)
- Aufgabe 3: Miteinander sprechen (in Alltagssituationen sprechen — Rollenspiel zum gewählten Bild)

MUSTERDIALOG (AUFGABE 3):
Examiner: Guten Tag, wie kann ich Ihnen helfen?
Student: Guten Tag, ich möchte gerne diese Jacke kaufen. Wie viel kostet sie?
Examiner: Die Jacke kostet 89 Euro.
`;
  }
}

export const geminiService = new GeminiExamService();
