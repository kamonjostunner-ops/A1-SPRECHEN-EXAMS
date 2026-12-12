import { jsPDF } from 'jspdf';
import { getSprechenSpec } from '../data/sprechenSpec';
import {
  AppExamSettings,
  CandidateDetails,
  ExamSet,
  ExportScope,
  isA2ExamSet,
} from '../types/exam';
import {
  pairDialogueLines,
  pairPictureQuestionAnswers,
  pairTopicAnswers,
  splitAnswerBlocksByPictures,
} from '../utils/osdAnswerHelpers';
import { getCachedOsdImage, OSD_ASSET_PATHS } from './osdImageCache';

interface OsdFooterMeta {
  versionCode: string;
  serial: string;
  centerNote: string;
}

export class PdfGenerator {
  private static readonly PAGE_WIDTH = 210;
  private static readonly PAGE_HEIGHT = 297;
  private static readonly MARGIN_LEFT = 15;
  private static readonly MARGIN_RIGHT = 195;
  private static readonly USABLE_WIDTH = 180;
  private static readonly BOTTOM_MARGIN = 280;

  /**
   * Draws official German flag tricolor bar at the top of Hören / Solution pages
   */
  private static drawTricolorBar(doc: jsPDF, y: number = 8): void {
    const segmentWidth = this.USABLE_WIDTH / 3;
    doc.setFillColor(0, 0, 0);
    doc.rect(this.MARGIN_LEFT, y, segmentWidth, 2, 'F');
    doc.setFillColor(221, 0, 0);
    doc.rect(this.MARGIN_LEFT + segmentWidth, y, segmentWidth, 2, 'F');
    doc.setFillColor(255, 206, 0);
    doc.rect(this.MARGIN_LEFT + segmentWidth * 2, y, segmentWidth, 2, 'F');
  }

  /**
   * Draws 4 optical registration square marks at page corners (matching reference PDF)
   */
  private static drawCornerMarks(doc: jsPDF): void {
    const size = 3.2;
    const inset = 6.5;
    doc.setFillColor(15, 23, 42);
    doc.rect(inset, inset, size, size, 'F');
    doc.rect(this.PAGE_WIDTH - inset - size, inset, size, size, 'F');
    doc.rect(inset, this.PAGE_HEIGHT - inset - size, size, size, 'F');
    doc.rect(this.PAGE_WIDTH - inset - size, this.PAGE_HEIGHT - inset - size, size, size, 'F');
  }

  /**
   * Draws the 3-column ÖSD / Goethe-Institut masthead & breadcrumb bar (matching reference PDF)
   */
  private static drawOsdMasthead(
    doc: jsPDF,
    moduleTitle: string,
    formCode: string,
    breadcrumbText: string,
    isA2: boolean = false
  ): number {
    const level = isA2 ? 'A2' : 'A1';
    this.drawCornerMarks(doc);

    // Left: ösd wordmark + form code
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(11, 79, 138); // #0B4F8A
    doc.text('ösd', this.MARGIN_LEFT, 18.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(100, 116, 139);
    doc.text(formCode, this.MARGIN_LEFT, 22.5);

    // Center: Dark navy rectangular banner
    const barX = 56;
    const barW = 92;
    const barY = 13.5;
    const barH = 8.2;
    doc.setFillColor(15, 23, 42); // #0F172A
    doc.rect(barX, barY, barW, barH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(255, 255, 255);
    doc.text(`ÖSD Zertifikat ${level} · ${moduleTitle}`, barX + barW / 2, barY + 5.4, {
      align: 'center',
    });

    // Right: ÖSD ZERTIFIKAT A1/A2 + ZERTIFIZIERT · CEFR A1/A2
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`ÖSD ZERTIFIKAT ${level}`, this.MARGIN_RIGHT, 18.2, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(13, 148, 136); // #0D9488
    doc.text(`ZERTIFIZIERT · CEFR ${level}`, this.MARGIN_RIGHT, 22.2, { align: 'right' });

    // Full hairline divider
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.35);
    doc.line(this.MARGIN_LEFT, 25.5, this.MARGIN_RIGHT, 25.5);

    // Breadcrumb label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text(breadcrumbText.toUpperCase(), this.MARGIN_LEFT, 30.2);

    return 33.5;
  }

  private static drawOsdSprechenMasthead(
    doc: jsPDF,
    breadcrumbText: string,
    isA2: boolean = false
  ): number {
    const spec = getSprechenSpec(isA2);
    return this.drawOsdMasthead(doc, 'Modul Sprechen', spec.timing.osdCode, breadcrumbText, isA2);
  }

  /**
   * Draws dark navy header bar for a bordered ÖSD card
   */
  private static drawDarkCardHeader(
    doc: jsPDF,
    y: number,
    title: string
  ): number {
    const headerH = 7.5;
    doc.setFillColor(15, 23, 42); // #0F172A
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, headerH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(255, 255, 255);
    doc.text(title, this.MARGIN_LEFT + 3.5, y + 5.1);
    return y + headerH;
  }

  /**
   * Draws solid straight-border light-gray Aufgabe banner bar
   */
  private static drawDottedAufgabeBanner(
    doc: jsPDF,
    y: number,
    title: string,
    rightLabel?: string
  ): number {
    const bannerH = 8.2;
    doc.setFillColor(241, 245, 249);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, bannerH, 'F');

    doc.setDrawColor(51, 65, 85);
    doc.setLineWidth(0.45);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, bannerH, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(15, 23, 42);
    doc.text(title, this.MARGIN_LEFT + 3.5, y + 5.6);

    if (rightLabel) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.4);
      doc.setTextColor(71, 85, 105);
      doc.text(rightLabel, this.MARGIN_RIGHT - 3.5, y + 5.6, { align: 'right' });
    }

    return y + bannerH;
  }

  /**
   * Draws Situation prose with bold "Situation:" prefix matching PDF
   */
  private static drawSituationProse(
    doc: jsPDF,
    x: number,
    y: number,
    maxW: number,
    text: string
  ): number {
    const trimmed = text.trim();
    const hasPrefix = /^Situation:/i.test(trimmed);
    if (hasPrefix) {
      const rest = trimmed.replace(/^Situation:\s*/i, '');
      const fullLines = doc.splitTextToSize(`Situation: ${rest}`, maxW);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(30, 41, 59);
      doc.text(fullLines, x, y);
      // Overlay bold "Situation:" cleanly on line 1
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('Situation:', x, y);
      return y + fullLines.length * 4.5;
    }
    const lines = doc.splitTextToSize(trimmed, maxW);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(30, 41, 59);
    doc.text(lines, x, y);
    return y + lines.length * 4.5;
  }

  /**
   * Adds footer with page numbers (uses reference PDF style for institutional Hören & Sprechen pages)
   */
  private static addFooter(
    doc: jsPDF,
    pageNum: number,
    totalPages: number,
    serial: string,
    osdMeta?: OsdFooterMeta
  ): void {
    if (osdMeta) {
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.line(this.MARGIN_LEFT, 281.5, this.MARGIN_RIGHT, 281.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `${osdMeta.versionCode} · ${osdMeta.serial}`,
        this.MARGIN_LEFT,
        286.2
      );

      doc.setFont('helvetica', 'italic');
      doc.text(osdMeta.centerNote, 105, 286.2, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(51, 65, 85);
      doc.text(`Seite ${pageNum} von ${totalPages}`, this.MARGIN_RIGHT, 286.2, {
        align: 'right',
      });
      return;
    }

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.2);
    doc.line(this.MARGIN_LEFT, 287, this.MARGIN_RIGHT, 287);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    const certLevel = /OSD-A2-/i.test(serial) ? 'A2' : 'A1';
    doc.text(`ÖSD Zertifikat ${certLevel} • ${serial}`, this.MARGIN_LEFT, 292);
    doc.text(`Seite ${pageNum} von ${totalPages}`, this.MARGIN_RIGHT - 18, 292);
  }

  /**
   * Draws an array of crisp monospaced character entry boxes (e.g., for Teilnehmernummer or Date)
   */
  private static drawCharBoxes(
    doc: jsPDF,
    x: number,
    y: number,
    count: number,
    boxSize: number = 4.6,
    gap: number = 1.0,
    separatorIndices: number[] = [],
    fillText: string = ''
  ): void {
    let cx = x;
    const cleanChars = fillText.replace(/[^0-9A-Za-z]/g, '');
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.32);
    for (let i = 0; i < count; i++) {
      doc.setFillColor(255, 255, 255);
      doc.rect(cx, y, boxSize, boxSize + 0.6, 'FD');
      const ch = cleanChars[i];
      if (ch) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(15, 23, 42);
        doc.text(ch, cx + boxSize / 2, y + boxSize - 0.6, { align: 'center' });
      }
      cx += boxSize + gap;
      if (separatorIndices.includes(i)) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(15, 23, 42);
        doc.text('.', cx + 0.2, y + boxSize - 0.6);
        cx += 2.2;
      }
    }
  }

  /**
   * Draws a cached ÖSD image fitted cleanly inside (maxW, maxH) preserving aspect ratio
   */
  private static drawFittedImage(
    doc: jsPDF,
    url: string,
    x: number,
    y: number,
    maxW: number,
    maxH: number,
    centerX: boolean = true,
    centerY: boolean = false
  ): number {
    const img = getCachedOsdImage(url);
    if (!img || !img.width || !img.height) return 0;
    const ratio = img.width / img.height;
    let drawW = maxW;
    let drawH = drawW / ratio;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * ratio;
    }
    const drawX = centerX ? x + (maxW - drawW) / 2 : x;
    const drawY = centerY ? y + (maxH - drawH) / 2 : y;
    doc.addImage(img.dataUrl, img.format, drawX, drawY, drawW, drawH);
    return drawH;
  }

  /**
   * Draws the gray pill bar with mouth icon + Sprechen header row (without Name field)
   */
  private static drawSprechenCandidateStrip(
    doc: jsPDF,
    y: number,
    _exam: ExamSet,
    _candidateDetails?: CandidateDetails,
    rightTopLabel: string = 'insgesamt ca. 10 Minuten, max. 25 Punkte'
  ): number {
    // Gray pill bar (left ~82mm)
    const pillW = 82;
    const pillH = 7.8;
    doc.setFillColor(226, 232, 240);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.3);
    doc.roundedRect(this.MARGIN_LEFT, y + 1.2, pillW, pillH, 1.5, 1.5, 'FD');

    const icon = getCachedOsdImage(OSD_ASSET_PATHS.sprechenIcon);
    if (icon && icon.width && icon.height) {
      const ovalW = 13;
      const ovalH = 9.5;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(100, 116, 139);
      doc.setLineWidth(0.32);
      doc.roundedRect(this.MARGIN_LEFT + 2.5, y + 0.3, ovalW, ovalH, 4.5, 4.5, 'FD');

      const ratio = icon.width / icon.height;
      let iW = ovalW - 3;
      let iH = iW / ratio;
      if (iH > ovalH - 2) {
        iH = ovalH - 2;
        iW = iH * ratio;
      }
      doc.addImage(
        icon.dataUrl,
        icon.format,
        this.MARGIN_LEFT + 2.5 + (ovalW - iW) / 2,
        y + 0.3 + (ovalH - iH) / 2,
        iW,
        iH
      );
    }

    // Bold "Sprechen" left + duration/points right
    const row2Y = y + 15.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Sprechen', this.MARGIN_LEFT, row2Y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(30, 41, 59);
    doc.text(rightTopLabel, this.MARGIN_RIGHT, row2Y, { align: 'right' });

    return row2Y + 4.5;
  }

  /**
   * Renders Page 1: Minimalistic & Logical Merged Cover Sheet
   * (Titelblatt + Teilnehmerdaten + Prüfungshinweise + Prüfungsübersicht + Öffnungshinweis).
   */
  private static renderSealedTitelblatt(
    doc: jsPDF,
    exam: ExamSet,
    scope: ExportScope,
    setIndex: number = 1,
    footerMap?: Map<number, OsdFooterMeta>,
    candidateDetails?: CandidateDetails
  ): void {
    const isA2 = isA2ExamSet(exam);
    const spec = getSprechenSpec(isA2);
    const scopeModuleLabel =
      scope === 'OSD_SPRECHEN' || scope === 'OSD_A2_SPRECHEN'
        ? `ÖSD ZERTIFIKAT ${spec.level} — MODUL SPRECHEN`
        : 'MODUL SPRECHEN (MÜNDLICHER AUSDRUCK)';
    const scopeShort =
      scope === 'OSD_SPRECHEN' || scope === 'OSD_A2_SPRECHEN'
        ? 'ÖSD Sprechen'
        : 'Modul Sprechen';
    const formCode = spec.timing.osdCode;
    const versionCode = spec.timing.versionCode;

    let y = this.drawOsdMasthead(
      doc,
      scopeShort,
      formCode,
      `TITELBLATT & PRÜFUNGSÜBERSICHT · SATZ ${setIndex} · ${exam.serialNumber}`,
      isA2
    );

    // 1. Minimalistic Title Header Block with compact A1/A2 badge
    const titleH = 17;
    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, titleH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text(`ÖSD ZERTIFIKAT ${spec.level} — SPRECHEN`, this.MARGIN_LEFT + 5, y + 6.8);

    // Compact right A1/A2 seal box geometry
    const badgeW = 19;
    const badgeH = 11.4;
    const badgeX = this.MARGIN_RIGHT - badgeW - 3.5;
    const badgeY = y + 2.8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(245, 158, 11);
    const metaMaxW = badgeX - (this.MARGIN_LEFT + 5) - 4;
    const rawMetaLine = `${scopeModuleLabel}  ·  ${exam.serialNumber}  ·  Thema: ${exam.theme}`;
    const metaLines = doc.splitTextToSize(rawMetaLine, metaMaxW);
    doc.text(metaLines[0] || rawMetaLine, this.MARGIN_LEFT + 5, y + 12.8);

    // Compact right level seal box
    doc.setDrawColor(245, 158, 11);
    doc.setLineWidth(0.45);
    doc.rect(badgeX, badgeY, badgeW, badgeH);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text(spec.level, badgeX + badgeW / 2, badgeY + 7.6, { align: 'center' });
    y += titleH + 4;

    // 2. Compact Candidate Details Box (Teilnehmerdaten)
    const candStartY = y;
    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, 6.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(255, 255, 255);
    doc.text(
      'TEILNEHMERDATEN · BITTE VOR PRÜFUNGSBEGINN IN DRUCKSCHRIFT AUSFÜLLEN:',
      this.MARGIN_LEFT + 3.5,
      y + 4.3
    );
    let cy = y + 10.5;
    const midX = this.MARGIN_LEFT + this.USABLE_WIDTH / 2;

    // Row 1: Nachname | Vorname
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    doc.text('Familienname / Nachname:', this.MARGIN_LEFT + 4, cy);
    doc.text('Vorname(n):', midX + 4, cy);
    if (candidateDetails?.lastName) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.4);
      doc.setTextColor(15, 23, 42);
      doc.text(candidateDetails.lastName.slice(0, 34), this.MARGIN_LEFT + 4, cy + 4.7);
    }
    if (candidateDetails?.firstName) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.4);
      doc.setTextColor(15, 23, 42);
      doc.text(candidateDetails.firstName.slice(0, 34), midX + 4, cy + 4.7);
    }
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.28);
    doc.line(this.MARGIN_LEFT + 4, cy + 5.8, midX - 5, cy + 5.8);
    doc.line(midX + 4, cy + 5.8, this.MARGIN_RIGHT - 4, cy + 5.8);
    cy += 10.2;

    doc.setDrawColor(226, 232, 240);
    doc.line(this.MARGIN_LEFT + 3, cy - 2, this.MARGIN_RIGHT - 3, cy - 2);

    // Row 2: Teilnehmernummer (8 boxes) | Geburtsdatum
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    doc.text('Teilnehmernummer (ID):', this.MARGIN_LEFT + 4, cy + 1.8);
    doc.text('Geburtsdatum (TT.MM.JJJJ):', midX + 4, cy + 1.8);
    this.drawCharBoxes(
      doc,
      this.MARGIN_LEFT + 4,
      cy + 3.4,
      8,
      4.4,
      1.0,
      [],
      candidateDetails?.candidateId || ''
    );
    this.drawCharBoxes(
      doc,
      midX + 4,
      cy + 3.4,
      8,
      4.4,
      0.9,
      [1, 3],
      candidateDetails?.birthDate || ''
    );
    cy += 12.2;

    doc.setDrawColor(226, 232, 240);
    doc.line(this.MARGIN_LEFT + 3, cy - 1.8, this.MARGIN_RIGHT - 3, cy - 1.8);

    // Row 3: Prüfungszentrum / Datum | Unterschrift
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    doc.text('Prüfungszentrum / Prüfungsdatum:', this.MARGIN_LEFT + 4, cy + 1.8);
    doc.text('Unterschrift Teilnehmer/-in:', midX + 4, cy + 1.8);
    const centerAndDate = [candidateDetails?.examCenter, candidateDetails?.examDate]
      .filter(Boolean)
      .join(' · ');
    if (centerAndDate) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(15, 23, 42);
      doc.text(centerAndDate.slice(0, 38), this.MARGIN_LEFT + 4, cy + 6.4);
    }
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.28);
    doc.line(this.MARGIN_LEFT + 4, cy + 7.5, midX - 5, cy + 7.5);
    doc.line(midX + 4, cy + 7.5, this.MARGIN_RIGHT - 4, cy + 7.5);
    cy += 10.2;

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(this.MARGIN_LEFT, candStartY, this.USABLE_WIDTH, cy - candStartY);
    y = cy + 4;

    // 3. Minimalistic 3-Column Timing & Rules Bar
    const timingH = 13.5;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.35);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, timingH, 'FD');

    const colW = this.USABLE_WIDTH / 3;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.line(this.MARGIN_LEFT + colW, y, this.MARGIN_LEFT + colW, y + timingH);
    doc.line(this.MARGIN_LEFT + colW * 2, y, this.MARGIN_LEFT + colW * 2, y + timingH);

    const summaryCols = [
      {
        label: 'ARBEITSZEIT',
        val: isA2
          ? 'ca. 10 Min. (+ 10 Min. Vorb.)'
          : `insgesamt ca. ${spec.timing.examMinutes} Minuten (Aufgabe 1–3)`,
      },
      {
        label: 'BEWERTUNG & ZIEL',
        val: `${spec.timing.totalPoints} Punkte (ab ${spec.timing.passingPoints} P. bestanden)`,
      },
      {
        label: 'HILFSMITTEL',
        val: 'Keine Hilfsmittel (kein Wörterbuch)',
      },
    ];
    summaryCols.forEach((mc, i) => {
      const mx = this.MARGIN_LEFT + i * colW + 3.5;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(100, 116, 139);
      doc.text(mc.label, mx, y + 4.8);
      doc.setFontSize(7.6);
      doc.setTextColor(15, 23, 42);
      doc.text(mc.val, mx, y + 10.2);
    });
    y += timingH + 4;

    // 4. Concise Prüfungshinweise (Minimalistic 3 bullet items)
    const regStartY = y;
    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, 6.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(255, 255, 255);
    doc.text('WICHTIGE PRÜFUNGSHINWEISE:', this.MARGIN_LEFT + 3.5, y + 4.3);
    let regY = y + 10.5;

    const conciseRules = isA2
      ? [
          'Prüfungsformat ÖSD A2: Aufgabe 1 (Sich vorstellen — 5 aus 6 Themenblasen & Nachfragen), Aufgabe 2 (Gemeinsam eine Aufgabe lösen — 10 Min. Vorbereitungszeit).',
          'Vortragsweise: Sprechen Sie zusammenhängend in ganzen A2-Sätzen, begründen Sie Vorschläge („weil“, „dass“, „wenn“) und reagieren Sie auf Ihre Partnerin / Ihren Partner.',
          'Reglement: Wörterbücher, Mobiltelefone, Smartwatches und sonstige elektronische Geräte sind nicht gestattet.',
        ]
      : [
          'Prüfungsformat ÖSD A1: Aufgabe 1 (Sich vorstellen — 4 Themen aus 6 wählen), Aufgabe 2 (Situationen beschreiben — 1 aus 3 Bildern), Aufgabe 3 (Miteinander sprechen — Alltagssituation).',
          'Vortragsweise: Sprechen Sie freundlich, deutlich und in vollständigen, einfachen A1-Sätzen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
          'Reglement: Wörterbücher, Mobiltelefone, Smartwatches und sonstige elektronische Geräte sind nicht gestattet.',
        ];

    conciseRules.forEach((rule) => {
      const lines = doc.splitTextToSize(`• ${rule}`, this.USABLE_WIDTH - 8);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(30, 41, 59);
      doc.text(lines, this.MARGIN_LEFT + 4, regY);
      regY += lines.length * 3.6 + 1.8;
    });
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.35);
    doc.rect(this.MARGIN_LEFT, regStartY, this.USABLE_WIDTH, regY - regStartY + 1.2);
    y = regY + 5.2;

    // 5. Compact Prüfungsübersicht Table
    const overviewRows = spec.overviewRows.map((r) => ({
      part: r.part,
      format: r.taskFormat,
      detail: r.focus,
      duration: r.duration,
      points: r.maxPoints,
    }));

    const ovStartY = y;
    const ovHeadH = 6.2;
    const ovRowH = isA2 ? 9.2 : overviewRows.length > 5 ? 5.6 : 6.6;
    const ovTotalH = 8.5 + ovHeadH + overviewRows.length * ovRowH + 2.5;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.rect(this.MARGIN_LEFT, ovStartY, this.USABLE_WIDTH, ovTotalH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(15, 23, 42);
    doc.text(
      scope === 'OSD_SPRECHEN' || scope === 'OSD_A2_SPRECHEN'
        ? `ÜBERSICHT ÖSD SPRECHEN EXAMS (${spec.level}):`
        : `ÜBERSICHT DER SPRECHTEILE (${spec.level}):`,
      this.MARGIN_LEFT + 3.5,
      ovStartY + 5.5
    );

    const tblY = ovStartY + 8.5;
    doc.setFillColor(241, 245, 249);
    doc.rect(this.MARGIN_LEFT + 3.5, tblY, this.USABLE_WIDTH - 7, ovHeadH, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.line(this.MARGIN_LEFT + 3.5, tblY + ovHeadH, this.MARGIN_RIGHT - 3.5, tblY + ovHeadH);

    const ovCols = [
      this.MARGIN_LEFT + 5.5,
      this.MARGIN_LEFT + 33,
      this.MARGIN_LEFT + 92,
      this.MARGIN_LEFT + 148,
      this.MARGIN_RIGHT - 5.5,
    ];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.1);
    doc.setTextColor(30, 41, 59);
    doc.text('Teil', ovCols[0], tblY + 4.3);
    doc.text('Aufgabenformat', ovCols[1], tblY + 4.3);
    doc.text('Durchführung', ovCols[2], tblY + 4.3);
    doc.text('Dauer', ovCols[3], tblY + 4.3);
    doc.text('Punkte', ovCols[4], tblY + 4.3, { align: 'right' });

    overviewRows.forEach((row, rIdx) => {
      const ry = tblY + ovHeadH + rIdx * ovRowH;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.1);
      doc.setTextColor(15, 23, 42);
      doc.text(row.part, ovCols[0], ry + 4.2);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.9);
      doc.setTextColor(30, 41, 59);
      const formatLines = doc.splitTextToSize(row.format, 55);
      const detailLines = doc.splitTextToSize(row.detail, 53);
      doc.text(formatLines.slice(0, 2), ovCols[1], ry + 4.0);
      doc.text(detailLines.slice(0, 2), ovCols[2], ry + 4.0);
      doc.text(row.duration, ovCols[3], ry + 4.2);

      doc.setFont('helvetica', 'bold');
      doc.text(row.points, ovCols[4], ry + 4.2, { align: 'right' });

      if (rIdx < overviewRows.length - 1) {
        doc.setDrawColor(226, 232, 240);
        doc.line(this.MARGIN_LEFT + 3.5, ry + ovRowH, this.MARGIN_RIGHT - 3.5, ry + ovRowH);
      }
    });

    // 6. Minimal Bottom Seal Warning Notice
    const warnY = Math.max(ovStartY + ovTotalH + 5, 259);
    const warnH = 16.5;
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.55);
    doc.rect(this.MARGIN_LEFT, warnY, this.USABLE_WIDTH, warnH, 'FD');

    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT + 4, warnY + 4.5, 6.8, 6.8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(245, 158, 11);
    doc.text('!', this.MARGIN_LEFT + 7.4, warnY + 9.4, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(15, 23, 42);
    doc.text(
      'Dieses Aufgabenheft bitte erst nach Aufforderung durch die Prüfungsaufsicht umblättern!',
      this.MARGIN_LEFT + 14,
      warnY + 7.4
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    doc.text(
      'Prüfen Sie nach Freigabe sofort die Vollständigkeit. Mobiltelefone und Smartwatches sind ausgeschaltet abzugeben.',
      this.MARGIN_LEFT + 14,
      warnY + 12.6
    );

    if (footerMap) {
      footerMap.set(doc.getNumberOfPages(), {
        versionCode,
        serial: exam.serialNumber,
        centerNote: 'Aufgabenheft erst nach Aufforderung umblättern',
      });
    }
  }

  /**
   * Renders Official ÖSD Zertifikat A1 Sprechen Question Pages (strictly separated from Answers & Rubric)
   */
  private static renderSprechen(
    doc: jsPDF,
    exam: ExamSet,
    _includeAnswers: boolean,
    _setIndex: number = 1,
    footerMap?: Map<number, OsdFooterMeta>,
    candidateDetails?: CandidateDetails
  ): void {
    const isA2 = isA2ExamSet(exam);
    const spec = getSprechenSpec(isA2);

    const recordFooter = (centerNote: string) => {
      if (footerMap) {
        footerMap.set(doc.getNumberOfPages(), {
          versionCode: spec.timing.versionCode,
          serial: exam.serialNumber,
          centerNote,
        });
      }
    };

    // =========================================================================
    // SPRECHEN PAGE 2: AUFGABE 1 — ÜBER ETWAS SPRECHEN (SICH VORSTELLEN)
    // =========================================================================
    const teil1 = exam.sprechenTeile[0];
    let y = this.drawOsdSprechenMasthead(
      doc,
      `${(teil1?.title || 'AUFGABE 1 | ÜBER ETWAS SPRECHEN (SICH VORSTELLEN)').toUpperCase()} · ${exam.serialNumber}`,
      isA2
    );

    // Authentic PDF Gray Pill Strip + Mouth Icon + "Sprechen" Row
    y = this.drawSprechenCandidateStrip(
      doc,
      y,
      exam,
      candidateDetails,
      isA2
        ? 'insgesamt ca. 10 Minuten, max. 20 Punkte'
        : 'insgesamt ca. 10 Minuten, max. 25 Punkte'
    );

    if (teil1) {
      y = this.drawDottedAufgabeBanner(doc, y, teil1.title) + 6;
      y = this.drawSituationProse(doc, this.MARGIN_LEFT, y, this.USABLE_WIDTH, teil1.instruction) + 5;

      const a1ImgUrl = teil1.images?.[0]?.imageUrl || OSD_ASSET_PATHS.aufgabe1Bubbles;
      const frameY = y;
      const drawnH = this.drawFittedImage(
        doc,
        a1ImgUrl,
        this.MARGIN_LEFT + 6,
        frameY + 4,
        this.USABLE_WIDTH - 12,
        106,
        true
      );
      if (drawnH > 0) {
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.35);
        doc.roundedRect(this.MARGIN_LEFT, frameY, this.USABLE_WIDTH, drawnH + 8, 3.5, 3.5, 'S');
        y = frameY + drawnH + 14;
      }

      if (teil1.bulletPoints && teil1.bulletPoints.length > 0) {
        teil1.bulletPoints.forEach((bp) => {
          const bpLines = doc.splitTextToSize(`• ${bp}`, this.USABLE_WIDTH - 8);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(30, 41, 59);
          doc.text(bpLines, this.MARGIN_LEFT + 4, y);
          y += bpLines.length * 4.2 + 1.5;
        });
        y += 3;
      }
    }

    recordFooter('Aufgabe 1 · Aufgabenbogen');

    // =========================================================================
    // SPRECHEN PAGE 3: AUFGABE 2
    // =========================================================================
    const teil2 = exam.sprechenTeile[1];
    doc.addPage();
    y = this.drawOsdSprechenMasthead(
      doc,
      `${(teil2?.title || 'AUFGABE 2').toUpperCase()} · ${exam.serialNumber}`,
      isA2
    );

    if (teil2) {
      y =
        this.drawDottedAufgabeBanner(
          doc,
          y,
          teil2.title,
          `insgesamt ${spec.perTaskMaxPoints} Punkte`
        ) + 6;
      y = this.drawSituationProse(doc, this.MARGIN_LEFT, y, this.USABLE_WIDTH, teil2.instruction) + 3;

      // Bullet guidance points (when present; for A2 single planning board, keep compact)
      if (!isA2 && teil2.bulletPoints.length > 0) {
        teil2.bulletPoints.forEach((bp) => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.2);
          doc.setTextColor(15, 23, 42);
          doc.text(`•  ${bp}`, this.MARGIN_LEFT + 6, y);
          y += 5.0;
        });
        y += 4;
      }

      const pics =
        teil2.images && teil2.images.length > 0
          ? teil2.images
          : [
              { id: 'b1', number: 1, label: 'Bild 1', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild1 },
              { id: 'b2', number: 2, label: 'Bild 2', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild2 },
              { id: 'b3', number: 3, label: 'Bild 3', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild3 },
            ];

      if (pics.length === 1) {
        // Single full-width collaborative A2 planning grid visual
        y += 2;
        const frameY = y;
        const drawnH = this.drawFittedImage(
          doc,
          pics[0].imageUrl,
          this.MARGIN_LEFT + 4,
          frameY + 4,
          this.USABLE_WIDTH - 8,
          148,
          true
        );
        if (drawnH > 0) {
          doc.setDrawColor(203, 213, 225);
          doc.setLineWidth(0.35);
          doc.roundedRect(this.MARGIN_LEFT, frameY, this.USABLE_WIDTH, drawnH + 8, 3.5, 3.5, 'S');
          y = frameY + drawnH + 14;
        }
        if (isA2) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8.8);
          doc.setTextColor(51, 65, 85);
          doc.text(
            'Bereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
            this.MARGIN_LEFT,
            Math.min(y, 272)
          );
        }
      } else {
        // A1 2+1 Grid with Square Dark-Gray Corner Tabs & Zero Spoiler Captions
        const colGap = 10;
        const rowGap = 7;
        const cardW = (this.USABLE_WIDTH - colGap) / 2;
        const tabSize = 6.2;
        const imgFrameH = 60;

        pics.slice(0, 3).forEach((pic, pIdx) => {
          const col = pIdx % 2;
          const row = Math.floor(pIdx / 2);
          const px = this.MARGIN_LEFT + col * (cardW + colGap);
          const py = y + row * (tabSize + imgFrameH + rowGap);

          doc.setFillColor(82, 82, 82);
          doc.rect(px, py, tabSize, tabSize, 'F');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(255, 255, 255);
          doc.text(String(pic.number || pIdx + 1), px + tabSize / 2, py + 4.4, {
            align: 'center',
          });

          const frameTop = py + tabSize;
          doc.setFillColor(255, 255, 255);
          doc.setDrawColor(148, 163, 184);
          doc.setLineWidth(0.35);
          doc.roundedRect(px, frameTop, cardW, imgFrameH, 2.5, 2.5, 'FD');
          this.drawFittedImage(
            doc,
            pic.imageUrl,
            px + 1,
            frameTop + 1,
            cardW - 2,
            imgFrameH - 2,
            true,
            true
          );
        });

        const gridBottomY =
          y + Math.ceil(Math.min(3, pics.length) / 2) * (tabSize + imgFrameH + rowGap);
        y = gridBottomY + 2;
      }
    }

    recordFooter('Aufgabe 2 · Aufgabenbogen');

    // =========================================================================
    // SPRECHEN PAGE 4: AUFGABE 3 — ONLY WHEN PRESENT (A1 EXAMS)
    // =========================================================================
    const teil3 = exam.sprechenTeile[2];
    if (teil3) {
      doc.addPage();
      y = this.drawOsdSprechenMasthead(
        doc,
        `${(teil3.title || 'AUFGABE 3 | MITEINANDER SPRECHEN').toUpperCase()} · ${exam.serialNumber}`,
        isA2
      );

      y =
        this.drawDottedAufgabeBanner(
          doc,
          y,
          teil3.title,
          `insgesamt ${spec.perTaskMaxPoints} Punkte`
        ) + 6;
      y = this.drawSituationProse(doc, this.MARGIN_LEFT, y, this.USABLE_WIDTH, teil3.instruction) + 6;

      const a3ImgUrl = teil3.images?.[0]?.imageUrl || OSD_ASSET_PATHS.aufgabe3Rollenspiel;
      const frame3Y = y;
      const a3DrawnH = this.drawFittedImage(
        doc,
        a3ImgUrl,
        this.MARGIN_LEFT + 6,
        frame3Y + 4,
        this.USABLE_WIDTH - 12,
        104,
        true
      );
      if (a3DrawnH > 0) {
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.35);
        doc.roundedRect(
          this.MARGIN_LEFT,
          frame3Y,
          this.USABLE_WIDTH,
          a3DrawnH + 8,
          3.5,
          3.5,
          'S'
        );
        y = frame3Y + a3DrawnH + 14;
      }

      if (teil3.bulletPoints && teil3.bulletPoints.length > 0) {
        teil3.bulletPoints.forEach((bp) => {
          const bpLines = doc.splitTextToSize(`• ${bp}`, this.USABLE_WIDTH - 8);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(30, 41, 59);
          doc.text(bpLines, this.MARGIN_LEFT + 4, y);
          y += bpLines.length * 4.2 + 1.5;
        });
        y += 3;
      }

      recordFooter('Aufgabe 3 · Aufgabenbogen (ohne Lösungen)');
    }
  }

  /**
   * Generates a standalone official PDF Blob for an individual exam set
   * (student exam pages first, optionally followed by a separated Solutions & Rubric appendix)
   */
  public static generateExamPdfBlob(
    exam: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    includeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Blob {
    if (scope === 'ANSWER_KEY') {
      return this.generateSolutionPdfBlob(exam, 'FULL_BOOKLET', settings);
    }

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const osdFooters = new Map<number, OsdFooterMeta>();

    // Page 1: Merged Minimalistic Cover & Exam Overview (Titelblatt + Hinweise + Übersicht)
    this.renderSealedTitelblatt(doc, exam, scope, 1, osdFooters, candidateDetails);

    doc.addPage();
    this.renderSprechen(doc, exam, false, 1, osdFooters, candidateDetails);

    if (includeAnswers) {
      doc.addPage();
      this.renderSolutionContent(doc, exam, scope);
    }

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(doc, p, totalPages, exam.serialNumber, osdFooters.get(p));
    }

    return doc.output('blob');
  }

  /**
   * Renders Official Solution Key + Evaluation Rubrics (BEWERTUNG SPRECHEN)
   */
  private static renderSolutionContent(
    doc: jsPDF,
    exam: ExamSet,
    scope: ExportScope
  ): void {
    const isA2 = isA2ExamSet(exam);
    const spec = getSprechenSpec(isA2);
    this.drawCornerMarks(doc);
    this.drawTricolorBar(doc, 10);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(`AMTLICHE ${spec.level} MUSTERLÖSUNGEN & BEWERTUNGSSCHEMA`, this.MARGIN_LEFT, 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    const scopeText =
      scope === 'ANSWER_KEY' || scope === 'FULL_BOOKLET' ? `${spec.level} SPRECHEN` : scope;
    doc.text(
      `Prüfungssatz: ${exam.serialNumber} • ${exam.title} • Bereich: ${scopeText}`,
      this.MARGIN_LEFT,
      24
    );

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.35);
    doc.line(this.MARGIN_LEFT, 27, this.MARGIN_RIGHT, 27);

    let y = 33;

    if (
      scope === 'FULL_BOOKLET' ||
      scope === 'ANSWER_KEY' ||
      scope === 'OSD_SPRECHEN' ||
      scope === 'OSD_A2_SPRECHEN'
    ) {
      if (y + 55 > this.BOTTOM_MARGIN) {
        doc.addPage();
        this.drawCornerMarks(doc);
        y = 20;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(
        `ÖSD ${spec.level} Sprechen — Musterdialoge, Redemittel & ÖSD Bewertungsschema (${spec.timing.totalPoints} P.)`,
        this.MARGIN_LEFT,
        y
      );
      y += 6;

      exam.sprechenTeile.forEach((teil) => {
        const isMultiImage = Boolean(teil.images && teil.images.length > 1);
        const isTopicBubble =
          !isMultiImage &&
          (teil.teilNumber === 1 || /^\s*•\s+/.test(teil.sampleDialogueOrSpeech));

        // Aufgabe 2 (Multi-image A1): Attach each Photo directly beside its own Answers with English directly below EACH answer
        if (isMultiImage && teil.images) {
          if (y + 52 > this.BOTTOM_MARGIN) {
            doc.addPage();
            this.drawCornerMarks(doc);
            y = 20;
          }
          y =
            this.drawDottedAufgabeBanner(
              doc,
              y,
              teil.title,
              `Musterlösung · max. ${spec.perTaskMaxPoints} Punkte`
            ) + 4;

          const deBlocks = splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeech, teil.images);
          const enBlocks = teil.sampleDialogueOrSpeechEn
            ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeechEn, teil.images)
            : [];

          const picColW = 56;
          const textX = this.MARGIN_LEFT + 3.5 + picColW + 5;
          const textW = this.MARGIN_RIGHT - 3.5 - textX;
          const tabSz = 5.4;
          const picFrameH = 42;

          teil.images.forEach((pic, pIdx) => {
            const picNum = pic.number || pIdx + 1;
            const deBlock = deBlocks[pIdx] || '';
            const enBlock = enBlocks[pIdx] || '';
            const pairedBlock = pairPictureQuestionAnswers(deBlock, enBlock);

            let rightH = 0;
            if (pairedBlock.headingDe) {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(8.1);
              const hDeW = doc.splitTextToSize(pairedBlock.headingDe, textW);
              rightH += hDeW.length * 3.6;
              if (pairedBlock.headingEn) {
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(7.1);
                const hEnW = doc.splitTextToSize(pairedBlock.headingEn, textW);
                rightH += hEnW.length * 3.1;
              }
              rightH += 1.6;
            }

            pairedBlock.items.forEach((item) => {
              if (item.questionDe) {
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(7.8);
                const qW = doc.splitTextToSize(item.questionDe, textW);
                rightH += qW.length * 3.45;
                if (item.answerDe) {
                  doc.setFont('helvetica', 'normal');
                  doc.setFontSize(7.8);
                  const aW = doc.splitTextToSize(item.answerDe, textW);
                  rightH += aW.length * 3.45;
                }
              } else {
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(7.8);
                const rW = doc.splitTextToSize(item.rawDe, textW);
                rightH += rW.length * 3.45;
              }
              const enText = item.questionEn
                ? `${item.questionEn} ${item.answerEn || ''}`.trim()
                : item.answerEn || item.rawEn || '';
              if (enText) {
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(7.1);
                const eW = doc.splitTextToSize(enText, textW - 3);
                rightH += 0.6 + eW.length * 3.2;
              }
              rightH += 1.6;
            });

            const leftH = tabSz + picFrameH + 2;
            const rowCardH = Math.max(leftH, rightH + 2) + 6;

            if (y + rowCardH > this.BOTTOM_MARGIN) {
              doc.addPage();
              this.drawCornerMarks(doc);
              y =
                this.drawDottedAufgabeBanner(
                  doc,
                  18,
                  `${teil.title} (Fortsetzung)`,
                  'Musterlösung'
                ) + 4;
            }

            doc.setFillColor(248, 250, 252);
            doc.setDrawColor(203, 213, 225);
            doc.setLineWidth(0.35);
            doc.roundedRect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, rowCardH, 2, 2, 'FD');

            // Left column: Dark-gray square badge + rounded picture frame
            const px = this.MARGIN_LEFT + 3.5;
            const py = y + 3;
            doc.setFillColor(82, 82, 82);
            doc.rect(px, py, tabSz, tabSz, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8.2);
            doc.setTextColor(255, 255, 255);
            doc.text(String(picNum), px + tabSz / 2, py + 3.9, { align: 'center' });

            doc.setFillColor(255, 255, 255);
            doc.setDrawColor(148, 163, 184);
            doc.setLineWidth(0.3);
            doc.roundedRect(px, py + tabSz, picColW, picFrameH, 2, 2, 'FD');
            this.drawFittedImage(
              doc,
              pic.imageUrl,
              px + 1,
              py + tabSz + 1,
              picColW - 2,
              picFrameH - 2,
              true,
              true
            );

            // Right column: Each German Q&A immediately followed by its English translation
            let ty = y + 6.2;
            if (pairedBlock.headingDe) {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(8.1);
              doc.setTextColor(15, 23, 42);
              const hDeW = doc.splitTextToSize(pairedBlock.headingDe, textW);
              doc.text(hDeW, textX, ty);
              ty += hDeW.length * 3.6;
              if (pairedBlock.headingEn) {
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(7.1);
                doc.setTextColor(100, 116, 139);
                const hEnW = doc.splitTextToSize(pairedBlock.headingEn, textW);
                doc.text(hEnW, textX, ty);
                ty += hEnW.length * 3.1;
              }
              ty += 1.6;
            }

            pairedBlock.items.forEach((item) => {
              if (item.questionDe) {
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(7.8);
                doc.setTextColor(185, 28, 28);
                const qW = doc.splitTextToSize(item.questionDe, textW);
                doc.text(qW, textX, ty);
                ty += qW.length * 3.45;

                if (item.answerDe) {
                  doc.setFont('helvetica', 'normal');
                  doc.setFontSize(7.8);
                  doc.setTextColor(30, 41, 59);
                  const aW = doc.splitTextToSize(item.answerDe, textW);
                  doc.text(aW, textX, ty);
                  ty += aW.length * 3.45;
                }
              } else {
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(7.8);
                doc.setTextColor(30, 41, 59);
                const rW = doc.splitTextToSize(item.rawDe, textW);
                doc.text(rW, textX, ty);
                ty += rW.length * 3.45;
              }

              const enText = item.questionEn
                ? `${item.questionEn} ${item.answerEn || ''}`.trim()
                : item.answerEn || item.rawEn || '';
              if (enText) {
                ty += 0.6;
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(7.1);
                doc.setTextColor(71, 85, 105);
                const eW = doc.splitTextToSize(enText, textW - 3);
                const enTop = ty - 2.3;
                const enBottom = ty + (eW.length - 1) * 3.2 + 0.6;
                doc.setDrawColor(203, 213, 225);
                doc.setLineWidth(0.45);
                doc.line(textX + 0.8, enTop, textX + 0.8, enBottom);
                doc.text(eW, textX + 3, ty);
                ty += eW.length * 3.2;
              }
              ty += 1.6;
            });

            y += rowCardH + 3.5;
          });

          if (teil.usefulPhrases && teil.usefulPhrases.length > 0) {
            if (y + 22 > this.BOTTOM_MARGIN) {
              doc.addPage();
              this.drawCornerMarks(doc);
              y =
                this.drawDottedAufgabeBanner(
                  doc,
                  18,
                  `${teil.title} (Fortsetzung)`,
                  'Redemittel'
                ) + 4;
            }

            let boxStartY = y;
            let py = boxStartY + 5;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(7.8);
            doc.setTextColor(71, 85, 105);
            doc.text(
              'Nützliche Redemittel / Useful Phrases (DE / EN):',
              this.MARGIN_LEFT + 4,
              py
            );
            py += 4.2;

            teil.usefulPhrases.forEach((phrase, pIdx) => {
              const phraseEn = teil.usefulPhrasesEn?.[pIdx] || '';
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(7.8);
              const deW = doc.splitTextToSize(`• ${phrase}`, this.USABLE_WIDTH - 8);
              doc.setFont('helvetica', 'italic');
              doc.setFontSize(7.1);
              const enW = phraseEn
                ? doc.splitTextToSize(phraseEn, this.USABLE_WIDTH - 14)
                : [];
              const itemH =
                deW.length * 3.45 +
                (enW.length > 0 ? 0.6 + enW.length * 3.2 : 0) +
                2.0;

              if (py + itemH > this.BOTTOM_MARGIN) {
                doc.setDrawColor(203, 213, 225);
                doc.setLineWidth(0.35);
                doc.roundedRect(
                  this.MARGIN_LEFT,
                  boxStartY,
                  this.USABLE_WIDTH,
                  py - boxStartY + 1.5,
                  2,
                  2,
                  'S'
                );
                doc.addPage();
                this.drawCornerMarks(doc);
                boxStartY = 18;
                py = boxStartY + 5;
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(7.8);
                doc.setTextColor(71, 85, 105);
                doc.text(
                  'Nützliche Redemittel / Useful Phrases (Fortsetzung):',
                  this.MARGIN_LEFT + 4,
                  py
                );
                py += 4.2;
              }

              doc.setFont('helvetica', 'bold');
              doc.setFontSize(7.8);
              doc.setTextColor(15, 23, 42);
              doc.text(deW, this.MARGIN_LEFT + 4, py);
              py += deW.length * 3.45;

              if (enW.length > 0) {
                py += 0.6;
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(7.1);
                doc.setTextColor(71, 85, 105);
                const enTop = py - 2.3;
                const enBottom = py + (enW.length - 1) * 3.2 + 0.6;
                doc.setDrawColor(203, 213, 225);
                doc.setLineWidth(0.45);
                doc.line(this.MARGIN_LEFT + 7.5, enTop, this.MARGIN_LEFT + 7.5, enBottom);
                doc.text(enW, this.MARGIN_LEFT + 10, py);
                py += enW.length * 3.2;
              }
              py += 2.0;
            });

            doc.setDrawColor(203, 213, 225);
            doc.setLineWidth(0.35);
            doc.roundedRect(
              this.MARGIN_LEFT,
              boxStartY,
              this.USABLE_WIDTH,
              py - boxStartY + 1.5,
              2,
              2,
              'S'
            );
            y = py + 3.5;
          }

          y += 2;
          return;
        }

        const hasImgs =
          teil.images &&
          teil.images.some((im) => Boolean(getCachedOsdImage(im.imageUrl)));
        const maxSingleImgH = isA2 && teil.teilNumber === 2 ? 72 : 28;
        const imgRowH = hasImgs ? maxSingleImgH + 4 : 0;

        if (y + 38 + imgRowH > this.BOTTOM_MARGIN) {
          doc.addPage();
          this.drawCornerMarks(doc);
          y = 20;
        }

        let cardStartY = y;
        let innerY =
          this.drawDottedAufgabeBanner(
            doc,
            y,
            teil.title,
            `Musterlösung · max. ${spec.perTaskMaxPoints} Punkte`
          ) + 4.5;

        if (hasImgs && teil.images) {
          const count = Math.min(3, teil.images.length);
          const slotGap = 3;
          const slotW = (this.USABLE_WIDTH - 8 - slotGap * (count - 1)) / count;
          let maxDrawn = 0;
          teil.images.slice(0, 3).forEach((im, idx) => {
            const sx = this.MARGIN_LEFT + 4 + idx * (slotW + slotGap);
            const h = this.drawFittedImage(doc, im.imageUrl, sx, innerY, slotW, maxSingleImgH, true);
            if (h > maxDrawn) maxDrawn = h;
          });
          if (maxDrawn > 0) {
            innerY += maxDrawn + 3.5;
          }
        }

        if (isTopicBubble) {
          // Aufgabe 1: Render each topic bubble, its German answer, and English directly underneath
          const pairedTopics = pairTopicAnswers(
            teil.sampleDialogueOrSpeech,
            teil.sampleDialogueOrSpeechEn
          );

          pairedTopics.forEach((topic) => {
            const topicTitle = topic.topicDe.replace(/^•\s+/, '');
            const topicEnLabel = topic.topicEn
              ? ` (${topic.topicEn.replace(/^•\s+/, '')})`
              : '';

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            const headerWrapped = doc.splitTextToSize(
              `${topicTitle}${topicEnLabel}`,
              this.USABLE_WIDTH - 8
            );
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            const deWrapped = doc.splitTextToSize(topic.answerDe, this.USABLE_WIDTH - 8);
            doc.setFont('helvetica', 'italic');
            doc.setFontSize(7.4);
            const enWrapped = topic.answerEn
              ? doc.splitTextToSize(topic.answerEn, this.USABLE_WIDTH - 12)
              : [];

            const blockH =
              headerWrapped.length * 3.7 +
              deWrapped.length * 3.6 +
              (enWrapped.length > 0 ? 0.8 + enWrapped.length * 3.3 : 0) +
              3.2;

            if (innerY + blockH > this.BOTTOM_MARGIN) {
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.35);
              doc.roundedRect(
                this.MARGIN_LEFT,
                cardStartY,
                this.USABLE_WIDTH,
                innerY - cardStartY + 1.5,
                2,
                2,
                'S'
              );
              doc.addPage();
              this.drawCornerMarks(doc);
              cardStartY = 16;
              innerY =
                this.drawDottedAufgabeBanner(
                  doc,
                  16,
                  `${teil.title} (Fortsetzung)`,
                  'Musterlösung'
                ) + 4.5;
            }

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            doc.setTextColor(15, 23, 42);
            doc.text(topicTitle, this.MARGIN_LEFT + 4, innerY);
            if (topicEnLabel) {
              const titleWidth = doc.getTextWidth(topicTitle);
              doc.setFont('helvetica', 'italic');
              doc.setFontSize(7.5);
              doc.setTextColor(100, 116, 139);
              doc.text(topicEnLabel, this.MARGIN_LEFT + 4 + titleWidth, innerY);
            }
            innerY += 3.8;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(30, 41, 59);
            doc.text(deWrapped, this.MARGIN_LEFT + 4, innerY);
            innerY += deWrapped.length * 3.6;

            if (enWrapped.length > 0) {
              innerY += 0.8;
              doc.setFont('helvetica', 'italic');
              doc.setFontSize(7.4);
              doc.setTextColor(71, 85, 105);
              const enTop = innerY - 2.4;
              const enBottom = innerY + (enWrapped.length - 1) * 3.3 + 0.6;
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.45);
              doc.line(this.MARGIN_LEFT + 5, enTop, this.MARGIN_LEFT + 5, enBottom);
              doc.text(enWrapped, this.MARGIN_LEFT + 7.5, innerY);
              innerY += enWrapped.length * 3.3;
            }
            innerY += 2.6;
          });
        } else {
          // Aufgabe 3: Render each Examiner/Student German turn immediately followed by its English translation
          const pairedTurns = pairDialogueLines(
            teil.sampleDialogueOrSpeech,
            teil.sampleDialogueOrSpeechEn
          );

          pairedTurns.forEach((turn) => {
            const trimmed = turn.deLine;
            const isSpeaker = /^(Examiner|Student|A|B):/i.test(trimmed);
            const isSecondarySpeaker = /^(Student|B):/i.test(trimmed);
            const isNumQ = /^[1-4]\.\s+/.test(trimmed);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            const deWrapped = doc.splitTextToSize(trimmed, this.USABLE_WIDTH - 8);

            doc.setFont('helvetica', 'italic');
            doc.setFontSize(7.4);
            const enWrapped = turn.enLine
              ? doc.splitTextToSize(turn.enLine, this.USABLE_WIDTH - 12)
              : [];

            const turnH =
              deWrapped.length * 3.6 +
              (enWrapped.length > 0 ? 0.6 + enWrapped.length * 3.3 : 0) +
              1.6;

            if (innerY + turnH > this.BOTTOM_MARGIN) {
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.35);
              doc.roundedRect(
                this.MARGIN_LEFT,
                cardStartY,
                this.USABLE_WIDTH,
                innerY - cardStartY + 1.5,
                2,
                2,
                'S'
              );
              doc.addPage();
              this.drawCornerMarks(doc);
              cardStartY = 16;
              innerY =
                this.drawDottedAufgabeBanner(
                  doc,
                  16,
                  `${teil.title} (Fortsetzung)`,
                  'Musterlösung'
                ) + 4.5;
            }

            if (isSpeaker) {
              const colonIdx = trimmed.indexOf(':');
              const speaker = trimmed.slice(0, colonIdx + 1);
              const rest = trimmed.slice(colonIdx + 1).trim();
              doc.setFont('helvetica', 'normal');
              doc.setFontSize(8);
              doc.setTextColor(30, 41, 59);
              const fullWrapped = doc.splitTextToSize(`${speaker} ${rest}`, this.USABLE_WIDTH - 8);
              doc.text(fullWrapped, this.MARGIN_LEFT + 4, innerY);
              doc.setFont('helvetica', 'bold');
              if (isSecondarySpeaker) {
                doc.setTextColor(30, 64, 175);
              } else {
                doc.setTextColor(185, 28, 28);
              }
              doc.text(speaker, this.MARGIN_LEFT + 4, innerY);
              innerY += fullWrapped.length * 3.6;
            } else if (isNumQ) {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(8);
              doc.setTextColor(185, 28, 28);
              doc.text(deWrapped, this.MARGIN_LEFT + 4, innerY);
              innerY += deWrapped.length * 3.6;
            } else {
              doc.setFont('helvetica', 'normal');
              doc.setFontSize(8);
              doc.setTextColor(30, 41, 59);
              doc.text(deWrapped, this.MARGIN_LEFT + 4, innerY);
              innerY += deWrapped.length * 3.6;
            }

            if (enWrapped.length > 0) {
              innerY += 0.6;
              doc.setFont('helvetica', 'italic');
              doc.setFontSize(7.4);
              doc.setTextColor(71, 85, 105);
              const enTop = innerY - 2.4;
              const enBottom = innerY + (enWrapped.length - 1) * 3.3 + 0.6;
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.45);
              doc.line(this.MARGIN_LEFT + 5, enTop, this.MARGIN_LEFT + 5, enBottom);
              doc.text(enWrapped, this.MARGIN_LEFT + 7.5, innerY);
              innerY += enWrapped.length * 3.3;
            }
            innerY += 1.6;
          });
        }

        if (teil.usefulPhrases && teil.usefulPhrases.length > 0) {
          if (innerY + 16 > this.BOTTOM_MARGIN) {
            doc.setDrawColor(203, 213, 225);
            doc.setLineWidth(0.35);
            doc.roundedRect(
              this.MARGIN_LEFT,
              cardStartY,
              this.USABLE_WIDTH,
              innerY - cardStartY + 1.5,
              2,
              2,
              'S'
            );
            doc.addPage();
            this.drawCornerMarks(doc);
            cardStartY = 16;
            innerY =
              this.drawDottedAufgabeBanner(
                doc,
                16,
                `${teil.title} (Fortsetzung)`,
                'Redemittel'
              ) + 4.5;
          } else {
            innerY += 1;
            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.3);
            doc.line(this.MARGIN_LEFT + 4, innerY, this.MARGIN_RIGHT - 4, innerY);
            innerY += 4.2;
          }

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.8);
          doc.setTextColor(71, 85, 105);
          doc.text(
            'Nützliche Redemittel / Useful Phrases (DE / EN):',
            this.MARGIN_LEFT + 4,
            innerY
          );
          innerY += 4.2;

          teil.usefulPhrases.forEach((phrase, pIdx) => {
            const phraseEn = teil.usefulPhrasesEn?.[pIdx] || '';
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(7.8);
            const deW = doc.splitTextToSize(`• ${phrase}`, this.USABLE_WIDTH - 8);
            doc.setFont('helvetica', 'italic');
            doc.setFontSize(7.1);
            const enW = phraseEn
              ? doc.splitTextToSize(phraseEn, this.USABLE_WIDTH - 14)
              : [];
            const itemH =
              deW.length * 3.45 +
              (enW.length > 0 ? 0.6 + enW.length * 3.2 : 0) +
              1.8;

            if (innerY + itemH > this.BOTTOM_MARGIN) {
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.35);
              doc.roundedRect(
                this.MARGIN_LEFT,
                cardStartY,
                this.USABLE_WIDTH,
                innerY - cardStartY + 1.5,
                2,
                2,
                'S'
              );
              doc.addPage();
              this.drawCornerMarks(doc);
              cardStartY = 16;
              innerY =
                this.drawDottedAufgabeBanner(
                  doc,
                  16,
                  `${teil.title} (Fortsetzung)`,
                  'Redemittel'
                ) + 4.5;
            }

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(7.8);
            doc.setTextColor(15, 23, 42);
            doc.text(deW, this.MARGIN_LEFT + 4, innerY);
            innerY += deW.length * 3.45;

            if (enW.length > 0) {
              innerY += 0.6;
              doc.setFont('helvetica', 'italic');
              doc.setFontSize(7.1);
              doc.setTextColor(71, 85, 105);
              const enTop = innerY - 2.3;
              const enBottom = innerY + (enW.length - 1) * 3.2 + 0.6;
              doc.setDrawColor(203, 213, 225);
              doc.setLineWidth(0.45);
              doc.line(this.MARGIN_LEFT + 7.5, enTop, this.MARGIN_LEFT + 7.5, enBottom);
              doc.text(enW, this.MARGIN_LEFT + 10, innerY);
              innerY += enW.length * 3.2;
            }
            innerY += 1.8;
          });
        }

        innerY += 1.5;
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.35);
        doc.roundedRect(this.MARGIN_LEFT, cardStartY, this.USABLE_WIDTH, innerY - cardStartY, 2, 2, 'S');
        y = innerY + 5;
      });

      // Official Rubric Summary
      if (y + 48 > this.BOTTOM_MARGIN) {
        doc.addPage();
        this.drawCornerMarks(doc);
        y = 20;
      }
      const rStart = y;
      let ry =
        this.drawDottedAufgabeBanner(
          doc,
          y,
          `BEWERTUNG SPRECHEN · NUR FÜR DIE PRÜFUNGSKOMMISSION (${spec.timing.totalPoints} PUNKTE)`
        ) + 5;
      spec.rubricRows.forEach((row) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        doc.text(`${row.part}:`, this.MARGIN_LEFT + 4.5, ry);
        doc.setFont('helvetica', 'normal');
        doc.text(row.criteria, this.MARGIN_LEFT + 68, ry);
        doc.setFont('helvetica', 'bold');
        doc.text(`= ${row.total}`, this.MARGIN_RIGHT - 4.5, ry, { align: 'right' });
        ry += 5.4;
      });
      ry += 1;
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.line(this.MARGIN_LEFT + 4, ry, this.MARGIN_RIGHT - 4, ry);
      ry += 5.2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        `GESAMTERGEBNIS: [      / ${spec.timing.totalPoints} Punkte]    STATUS:   [   ] BESTANDEN (ab ${spec.timing.passingPoints} P.)   [   ] NICHT BESTANDEN`,
        this.MARGIN_LEFT + 4.5,
        ry
      );
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.35);
      doc.roundedRect(this.MARGIN_LEFT, rStart, this.USABLE_WIDTH, ry - rStart + 4, 2, 2, 'S');

      // English Scoring Tips, CEFR A1/A2 Language Patterns & Notable Points
      const tips = spec.answerKeyTipsEn;
      y = ry + 9;
      if (y + 44 > this.BOTTOM_MARGIN) {
        doc.addPage();
        this.drawCornerMarks(doc);
        y = 20;
      }

      let tCardStart = y;
      let ty =
        this.drawDottedAufgabeBanner(
          doc,
          y,
          tips.title.toUpperCase()
        ) + 4.2;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.4);
      doc.setTextColor(71, 85, 105);
      const subWrapped = doc.splitTextToSize(
        tips.subtitle,
        this.USABLE_WIDTH - 9
      );
      doc.text(subWrapped, this.MARGIN_LEFT + 4.5, ty);
      ty += subWrapped.length * 3.3 + 2.5;

      tips.groups.forEach((group) => {
        if (ty + 16 > this.BOTTOM_MARGIN) {
          doc.setDrawColor(217, 119, 6);
          doc.setLineWidth(0.35);
          doc.roundedRect(
            this.MARGIN_LEFT,
            tCardStart,
            this.USABLE_WIDTH,
            ty - tCardStart + 1.5,
            2,
            2,
            'S'
          );
          doc.addPage();
          this.drawCornerMarks(doc);
          tCardStart = 18;
          ty =
            this.drawDottedAufgabeBanner(
              doc,
              18,
              `${tips.title.toUpperCase()} (CONT.)`
            ) + 4.5;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.1);
        doc.setTextColor(30, 58, 138);
        doc.text(group.heading, this.MARGIN_LEFT + 4.5, ty);
        ty += 4;

        group.items.forEach((item) => {
          const fullItem = `${item.label}: ${item.detail}`;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          const itemWrapped = doc.splitTextToSize(fullItem, this.USABLE_WIDTH - 12);
          const itemH = itemWrapped.length * 3.35 + 1.4;

          if (ty + itemH > this.BOTTOM_MARGIN) {
            doc.setDrawColor(217, 119, 6);
            doc.setLineWidth(0.35);
            doc.roundedRect(
              this.MARGIN_LEFT,
              tCardStart,
              this.USABLE_WIDTH,
              ty - tCardStart + 1.5,
              2,
              2,
              'S'
            );
            doc.addPage();
            this.drawCornerMarks(doc);
            tCardStart = 18;
            ty =
              this.drawDottedAufgabeBanner(
                doc,
                18,
                `${tips.title.toUpperCase()} (CONT.)`
              ) + 4.5;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8.1);
            doc.setTextColor(30, 58, 138);
            doc.text(`${group.heading} (cont.)`, this.MARGIN_LEFT + 4.5, ty);
            ty += 4;
          }

          doc.setFillColor(245, 158, 11);
          doc.circle(this.MARGIN_LEFT + 5.6, ty - 1, 0.75, 'F');
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.setTextColor(51, 65, 85);
          doc.text(itemWrapped, this.MARGIN_LEFT + 8, ty);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(15, 23, 42);
          doc.text(`${item.label}:`, this.MARGIN_LEFT + 8, ty);
          ty += itemH;
        });

        ty += 1.6;
      });

      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.35);
      doc.roundedRect(
        this.MARGIN_LEFT,
        tCardStart,
        this.USABLE_WIDTH,
        ty - tCardStart + 1.5,
        2,
        2,
        'S'
      );
    }
  }

  /**
   * Generates a dedicated Solution PDF Blob for an individual exam set
   */
  public static generateSolutionPdfBlob(
    exam: ExamSet,
    scope: ExportScope,
    _settings: AppExamSettings
  ): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    this.renderSolutionContent(doc, exam, scope);

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(doc, p, totalPages, `${exam.serialNumber} (Lösungen & Bewertung)`);
    }

    return doc.output('blob');
  }

  /**
   * Generates a single consolidated Master Omnibus PDF Blob containing all exam sets
   */
  public static generateOmnibusBatchPdfBlob(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    includeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const hasA2 = examSets.some((e) => isA2ExamSet(e));
    const hasA1 = examSets.some((e) => !isA2ExamSet(e));
    const levelTag = hasA1 && hasA2 ? 'A1 & A2' : hasA2 ? 'A2' : 'A1';
    const scopeLabel =
      scope === 'FULL_BOOKLET'
        ? 'Komplett'
        : scope === 'ANSWER_KEY'
        ? 'Loesungen_Bewertung'
        : scope;
    const osdFooters = new Map<number, OsdFooterMeta>();

    // --- Cover Page ---
    this.drawCornerMarks(doc);
    this.drawTricolorBar(doc, 15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(`${levelTag} GERMAN EXAMS — ÖSD ZERTIFIKAT ${levelTag}`, 105, 45, {
      align: 'center',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Gemeinsamer europäischer Referenzrahmen für Sprachen (CEFR ${levelTag})`, 105, 52, {
      align: 'center',
    });

    doc.setFillColor(15, 23, 42);
    doc.rect(45, 75, 120, 26, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(245, 158, 11);
    doc.text(
      `GESAMTAUSGABE • ${
        scope === 'ANSWER_KEY' ? 'LÖSUNGEN & BEWERTUNG' : scopeLabel.toUpperCase()
      }`,
      105,
      87,
      { align: 'center' }
    );
    const hasAnswersInOmnibus = scope === 'ANSWER_KEY' || includeAnswers;
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(
      hasAnswersInOmnibus
        ? `Alle ${examSets.length} Prüfungssätze mit amtlichen Musterlösungen`
        : `Alle ${examSets.length} Prüfungssätze · Saubere Kandidatenausgabe (ohne Lösungen)`,
      105,
      94,
      { align: 'center' }
    );

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(this.MARGIN_LEFT, 125, this.USABLE_WIDTH, 45);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('Amtliche Prüfungsmerkmale dieses Sammelwerks:', this.MARGIN_LEFT + 4, 132);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(
      `• Umfang: Alle ${examSets.length} Prüfungssätze (${examSets[0]?.serialNumber || ''} bis ${
        examSets[examSets.length - 1]?.serialNumber || ''
      })`,
      this.MARGIN_LEFT + 4,
      139
    );
    doc.text(
      `• Modul: ${
        scope === 'ANSWER_KEY' ? `Lösungen & Bewertung (${levelTag} Sprechen)` : scopeLabel
      } (ÖSD Zertifikat ${levelTag} Standard)`,
      this.MARGIN_LEFT + 4,
      145
    );
    doc.text(
      '• Aufbau: Kompaktes Titelblatt mit Teilnehmerdaten, Hinweisen & Prüfungsübersicht',
      this.MARGIN_LEFT + 4,
      151
    );
    doc.text(
      hasAnswersInOmnibus
        ? '• Musterlösungen: Vollständige Musterdialoge, Bewertungsbögen und Redemittel'
        : '• Kandidatenausgabe: Reine Prüfungsbögen ohne Lösungen (Antworten im separaten Lösungsschlüssel)',
      this.MARGIN_LEFT + 4,
      157
    );
    doc.text('• Norm: DIN A4 (210 × 297 mm) druckfertig vorbereitet', this.MARGIN_LEFT + 4, 163);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`Inhaltsverzeichnis der ${examSets.length} Prüfungssätze:`, this.MARGIN_LEFT, 180);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(51, 65, 85);

    const tocColW = (this.USABLE_WIDTH - 6) / 2;
    let tocY = 187;
    for (let i = 0; i < examSets.length; i += 2) {
      if (tocY > 272) {
        doc.addPage();
        this.drawCornerMarks(doc);
        this.drawTricolorBar(doc, 12);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(15, 23, 42);
        doc.text('Inhaltsverzeichnis (Fortsetzung):', this.MARGIN_LEFT, 22);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(51, 65, 85);
        tocY = 29;
      }

      const leftExam = examSets[i];
      const leftText = doc.splitTextToSize(
        `Satz ${i + 1} (${leftExam.serialNumber}): ${leftExam.title.replace(/^(?:ÖSD\s+)?(?:A1|A2)\s+Satz\s+\d+:\s*/i, '')}`,
        tocColW - 2
      )[0];
      doc.text(leftText, this.MARGIN_LEFT + 2, tocY);

      const rightExam = examSets[i + 1];
      if (rightExam) {
        const rightText = doc.splitTextToSize(
          `Satz ${i + 2} (${rightExam.serialNumber}): ${rightExam.title.replace(/^(?:ÖSD\s+)?(?:A1|A2)\s+Satz\s+\d+:\s*/i, '')}`,
          tocColW - 2
        )[0];
        doc.text(rightText, this.MARGIN_LEFT + tocColW + 6, tocY);
      }
      tocY += 6.2;
    }

    // Render each exam set starting on page 2
    examSets.forEach((exam, index) => {
      doc.addPage();
      if (scope === 'ANSWER_KEY') {
        this.renderSolutionContent(doc, exam, 'ANSWER_KEY');
        return;
      }

      this.renderSealedTitelblatt(doc, exam, scope, index + 1, osdFooters, candidateDetails);

      doc.addPage();
      this.renderSprechen(doc, exam, false, index + 1, osdFooters, candidateDetails);

      if (includeAnswers) {
        doc.addPage();
        this.renderSolutionContent(doc, exam, scope);
      }
    });

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(
        doc,
        p,
        totalPages,
        `Gesamtausgabe ${scopeLabel}`,
        osdFooters.get(p)
      );
    }

    return doc.output('blob');
  }
}
