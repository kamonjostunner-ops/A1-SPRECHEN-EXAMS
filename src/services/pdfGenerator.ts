import { jsPDF } from 'jspdf';
import {
  getTeil2TopicLabel,
  SPRECHEN_FOLIEN,
  SPRECHEN_OVERVIEW_ROWS,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import { AppExamSettings, ExamSet, ExportScope } from '../types/exam';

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
    breadcrumbText: string
  ): number {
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
    doc.text(`Goethe-Zertifikat A1 / ÖSD A1 · ${moduleTitle}`, barX + barW / 2, barY + 5.4, {
      align: 'center',
    });

    // Right: GOETHE-INSTITUT + ZERTIFIZIERT · CEFR A1
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('GOETHE-INSTITUT', this.MARGIN_RIGHT, 18.2, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(13, 148, 136); // #0D9488
    doc.text('ZERTIFIZIERT · CEFR A1', this.MARGIN_RIGHT, 22.2, { align: 'right' });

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

  private static drawOsdSprechenMasthead(doc: jsPDF, breadcrumbText: string): number {
    return this.drawOsdMasthead(doc, 'Modul Sprechen', SPRECHEN_TIMING.osdCode, breadcrumbText);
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
    doc.text(`Goethe-Institut / ÖSD Zertifikat A1 • ${serial}`, this.MARGIN_LEFT, 292);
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
    separatorIndices: number[] = []
  ): void {
    let cx = x;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.32);
    for (let i = 0; i < count; i++) {
      doc.setFillColor(255, 255, 255);
      doc.rect(cx, y, boxSize, boxSize + 0.6, 'FD');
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
   * Renders Page 1: Minimalistic & Logical Merged Cover Sheet
   * (Titelblatt + Teilnehmerdaten + Prüfungshinweise + Prüfungsübersicht + Öffnungshinweis).
   */
  private static renderSealedTitelblatt(
    doc: jsPDF,
    exam: ExamSet,
    scope: ExportScope,
    setIndex: number = 1,
    footerMap?: Map<number, OsdFooterMeta>
  ): void {
    const scopeModuleLabel =
      scope === 'OSD_SPRECHEN'
        ? 'ÖSD ZERTIFIKAT A1 — MODUL SPRECHEN'
        : 'MODUL SPRECHEN (MÜNDLICHER AUSDRUCK)';
    const scopeShort =
      scope === 'OSD_SPRECHEN' ? 'ÖSD Sprechen' : 'Modul Sprechen';
    const formCode = SPRECHEN_TIMING.osdCode;
    const versionCode = SPRECHEN_TIMING.versionCode;

    let y = this.drawOsdMasthead(
      doc,
      scopeShort,
      formCode,
      `TITELBLATT & PRÜFUNGSÜBERSICHT · SATZ ${setIndex} · ${exam.serialNumber}`
    );

    // 1. Minimalistic Title Header Block with compact A1 badge
    const titleH = 17;
    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, titleH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text('GOETHE-ZERTIFIKAT A1 / ÖSD ZERTIFIKAT A1', this.MARGIN_LEFT + 5, y + 6.8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(245, 158, 11);
    doc.text(
      `${scopeModuleLabel}  ·  ${exam.serialNumber}  ·  Thema: ${exam.theme}`,
      this.MARGIN_LEFT + 5,
      y + 12.8
    );

    // Compact right A1 seal box
    const badgeW = 19;
    const badgeH = 11.4;
    const badgeX = this.MARGIN_RIGHT - badgeW - 3.5;
    const badgeY = y + 2.8;
    doc.setDrawColor(245, 158, 11);
    doc.setLineWidth(0.45);
    doc.rect(badgeX, badgeY, badgeW, badgeH);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text('A1', badgeX + badgeW / 2, badgeY + 7.6, { align: 'center' });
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
    this.drawCharBoxes(doc, this.MARGIN_LEFT + 4, cy + 3.4, 8, 4.4, 1.0);
    this.drawCharBoxes(doc, midX + 4, cy + 3.4, 8, 4.4, 0.9, [1, 3]);
    cy += 12.2;

    doc.setDrawColor(226, 232, 240);
    doc.line(this.MARGIN_LEFT + 3, cy - 1.8, this.MARGIN_RIGHT - 3, cy - 1.8);

    // Row 3: Prüfungszentrum / Datum | Unterschrift
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    doc.text('Prüfungszentrum / Prüfungsdatum:', this.MARGIN_LEFT + 4, cy + 1.8);
    doc.text('Unterschrift Teilnehmer/-in:', midX + 4, cy + 1.8);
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
        val: `ca. ${SPRECHEN_TIMING.examMinutes} Minuten (3 Aufgaben / Teile)`,
      },
      {
        label: 'BEWERTUNG & ZIEL',
        val: `${SPRECHEN_TIMING.totalPoints} Punkte (ab ${SPRECHEN_TIMING.passingPoints} P. bestanden)`,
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
      doc.setFontSize(7.8);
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

    const conciseRules = [
      'Prüfungsformat A1: Die mündliche Prüfung umfasst 3 Teile (Sich vorstellen, Informationen erfragen/geben bzw. Bildimpuls, Bitten/Planen).',
      'Vortragsweise: Sprechen Sie freundlich, deutlich und in vollständigen, einfachen A1-Sätzen mit Ihrer Partnerin / Ihrem Partner.',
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
    const overviewRows = SPRECHEN_OVERVIEW_ROWS.map((r) => ({
      part: r.part,
      format: r.taskFormat,
      detail: r.focus,
      duration: r.duration,
      points: r.maxPoints,
    }));

    const ovStartY = y;
    const ovHeadH = 6.2;
    const ovRowH = overviewRows.length > 5 ? 5.6 : 6.6;
    const ovTotalH = 8.5 + ovHeadH + overviewRows.length * ovRowH + 2.5;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.rect(this.MARGIN_LEFT, ovStartY, this.USABLE_WIDTH, ovTotalH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(15, 23, 42);
    doc.text(
      scope === 'OSD_SPRECHEN'
        ? 'ÜBERSICHT ÖSD SPRECHEN EXAMS (A1):'
        : 'ÜBERSICHT DER SPRECHTEILE (A1):',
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
      this.MARGIN_LEFT + 36,
      this.MARGIN_LEFT + 92,
      this.MARGIN_LEFT + 144,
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
      doc.setTextColor(30, 41, 59);
      doc.text(row.format, ovCols[1], ry + 4.2);
      doc.text(row.detail, ovCols[2], ry + 4.2);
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
   * Renders Official ÖSD / Goethe A1 Sprechen Module Tasks (student-ready, no model answers)
   */
  private static renderSprechen(
    doc: jsPDF,
    exam: ExamSet,
    _includeAnswers: boolean,
    _setIndex: number = 1,
    footerMap?: Map<number, OsdFooterMeta>
  ): void {
    const recordFooter = (centerNote: string) => {
      if (footerMap) {
        footerMap.set(doc.getNumberOfPages(), {
          versionCode: SPRECHEN_TIMING.versionCode,
          serial: exam.serialNumber,
          centerNote,
        });
      }
    };

    const teil1 = exam.sprechenTeile[0];
    let y = this.drawOsdSprechenMasthead(
      doc,
      `${(teil1?.title || 'TEIL 1: SICH VORSTELLEN').toUpperCase()} · ${exam.serialNumber}`
    );

    if (teil1) {
      const cardStartY = y;
      let cy =
        this.drawDarkCardHeader(
          doc,
          y,
          `${teil1.title.toUpperCase()} (ca. ${teil1.durationMinutes} Min. · max. 30 Punkte)`
        ) + 6;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(15, 23, 42);
      doc.text('SITUATION & KONTEXT:', this.MARGIN_LEFT + 4.5, cy);
      cy += 4.5;

      const pLines = doc.splitTextToSize(teil1.promptContent, this.USABLE_WIDTH - 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(pLines, this.MARGIN_LEFT + 4.5, cy);
      cy += pLines.length * 4 + 4.5;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        'PLANUNGSPUNKTE (LEITPUNKTE) – Alle Punkte gemeinsam besprechen:',
        this.MARGIN_LEFT + 4.5,
        cy
      );
      cy += 5.5;

      teil1.bulletPoints.forEach((bp, idx) => {
        // Circular dark number badge
        const badgeX = this.MARGIN_LEFT + 6.5;
        const badgeY = cy - 1.1;
        doc.setFillColor(15, 23, 42);
        doc.circle(badgeX, badgeY, 2.0, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(255, 255, 255);
        doc.text(String(idx + 1), badgeX, badgeY + 0.85, { align: 'center' });

        const bpLines = doc.splitTextToSize(bp, this.USABLE_WIDTH - 16);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.3);
        doc.setTextColor(15, 23, 42);
        doc.text(bpLines, this.MARGIN_LEFT + 11, cy);
        cy += bpLines.length * 4 + 2.2;
      });

      cy += 2;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(this.MARGIN_LEFT + 4.5, cy, this.MARGIN_RIGHT - 4.5, cy);
      cy += 4.5;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.6);
      doc.setTextColor(71, 85, 105);
      const hintLines = doc.splitTextToSize(
        `Hinweis: ${teil1.instruction} Machen Sie konkrete Vorschläge, begründen Sie Ihre Ideen und gehen Sie auf Ihre Gesprächspartnerin / Ihren Gesprächspartner ein.`,
        this.USABLE_WIDTH - 9
      );
      doc.text(hintLines, this.MARGIN_LEFT + 4.5, cy);
      cy += hintLines.length * 3.6 + 3;

      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.45);
      doc.rect(this.MARGIN_LEFT, cardStartY, this.USABLE_WIDTH, cy - cardStartY);
      y = cy + 7;

      // Preparation Notes Box for Teil 1 (Stichpunkte during 15 Min. prep)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(15, 23, 42);
      doc.text(
        'VORBEREITUNGSNOTIZEN TEIL 1 (15 Min. Vorbereitungszeit — nur Stichpunkte):',
        this.MARGIN_LEFT,
        y
      );
      y += 3;

      const noteRowH = 9.5;
      const availNoteH = Math.max(85, 276 - y);
      const noteRows = Math.max(10, Math.min(15, Math.floor(availNoteH / noteRowH)));
      const noteBoxH = noteRows * noteRowH;
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.4);
      doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, noteBoxH);
      for (let r = 1; r <= noteRows; r++) {
        const ry = y + r * noteRowH;
        if (r < noteRows) {
          doc.setDrawColor(203, 213, 225);
          doc.setLineWidth(0.2);
          doc.line(this.MARGIN_LEFT, ry, this.MARGIN_RIGHT, ry);
        }
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.4);
        doc.setTextColor(148, 163, 184);
        doc.text(String(r), this.MARGIN_LEFT + 3.5, ry - 3.2);
      }
      y += noteBoxH + 5;
    }

    recordFooter('Ende von Teil 1');

    // =========================================================================
    // SPRECHEN PAGE 3: TEIL 2 — EIN THEMA PRÄSENTIEREN (5 FOLIEN)
    // =========================================================================
    const teil2 = exam.sprechenTeile[1];
    doc.addPage();
    y = this.drawOsdSprechenMasthead(
      doc,
      `${(teil2?.title || 'TEIL 2: INFORMATIONEN').toUpperCase()} · ${exam.serialNumber}`
    );

    if (teil2) {
      const card2StartY = y;
      let c2y =
        this.drawDarkCardHeader(
          doc,
          y,
          `${teil2.title.toUpperCase()} (ca. ${teil2.durationMinutes} Min. · max. 35 Punkte)`
        ) + 5;

      // Inset Theme Choice Bar (mirroring PDF Page 3/4 inset gray box)
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.3);
      const themeBoxH = 23;
      doc.rect(this.MARGIN_LEFT + 4, c2y, this.USABLE_WIDTH - 8, themeBoxH, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(15, 23, 42);
      doc.text('THEMENWAHL (Wählen Sie Thema A oder Thema B für Ihre Präsentation):', this.MARGIN_LEFT + 7.5, c2y + 4.8);

      const teil2Topic = getTeil2TopicLabel(teil2, exam.theme);

      // Checkbox A (full width row so long topic titles never overlap)
      doc.setDrawColor(15, 23, 42);
      doc.rect(this.MARGIN_LEFT + 7.5, c2y + 7.6, 3, 3);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.1);
      const themaALines = doc.splitTextToSize(`Thema A: ${teil2Topic}`, this.USABLE_WIDTH - 20);
      doc.text(themaALines[0] || `Thema A: ${teil2Topic}`, this.MARGIN_LEFT + 12.5, c2y + 10.2);

      // Checkbox B
      doc.rect(this.MARGIN_LEFT + 7.5, c2y + 12.6, 3, 3);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.0);
      doc.text('Thema B: Alltag & Gesellschaft (Alternativthema)', this.MARGIN_LEFT + 12.5, c2y + 15.2);

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.2);
      doc.setTextColor(71, 85, 105);
      const t2Instr = doc.splitTextToSize(teil2.promptContent, this.USABLE_WIDTH - 15);
      doc.text(t2Instr[0] || teil2.instruction, this.MARGIN_LEFT + 7.5, c2y + 20.4);

      c2y += themeBoxH + 4;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        'STRUKTUR DER PRÄSENTATION (5 FOLIEN) – Bereiten Sie zu jeder Folie kurze Stichpunkte vor:',
        this.MARGIN_LEFT + 4,
        c2y
      );
      c2y += 4;

      // 5 Presentation Slide Cards (Folien 1-5) with 3 generous ruled writing lines each
      SPRECHEN_FOLIEN.forEach((folie) => {
        const slideH = 37;
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.35);
        doc.rect(this.MARGIN_LEFT + 4, c2y, this.USABLE_WIDTH - 8, slideH, 'FD');

        // Slide top header bar (#F1F5F9)
        doc.setFillColor(241, 245, 249);
        doc.rect(this.MARGIN_LEFT + 4, c2y, this.USABLE_WIDTH - 8, 6.6, 'F');
        doc.setDrawColor(203, 213, 225);
        doc.line(this.MARGIN_LEFT + 4, c2y + 6.6, this.MARGIN_RIGHT - 4, c2y + 6.6);

        // Dark slide badge
        doc.setFillColor(15, 23, 42);
        doc.circle(this.MARGIN_LEFT + 8.5, c2y + 3.3, 1.9, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.8);
        doc.setTextColor(255, 255, 255);
        doc.text(String(folie.folieNumber), this.MARGIN_LEFT + 8.5, c2y + 4.1, {
          align: 'center',
        });

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.1);
        doc.setTextColor(15, 23, 42);
        doc.text(folie.title, this.MARGIN_LEFT + 13, c2y + 4.5);

        // Prompt cue
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.3);
        doc.setTextColor(71, 85, 105);
        doc.text(folie.cue, this.MARGIN_LEFT + 7.5, c2y + 11.1);

        // Three spacious ruled note lines inside slide card
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.1);
        doc.setTextColor(100, 116, 139);
        doc.text('Notizen:', this.MARGIN_LEFT + 7.5, c2y + 17.6);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.2);
        doc.line(this.MARGIN_LEFT + 20.5, c2y + 18.0, this.MARGIN_RIGHT - 8, c2y + 18.0);
        doc.line(this.MARGIN_LEFT + 7.5, c2y + 25.6, this.MARGIN_RIGHT - 8, c2y + 25.6);
        doc.line(this.MARGIN_LEFT + 7.5, c2y + 33.2, this.MARGIN_RIGHT - 8, c2y + 33.2);

        c2y += slideH + 2.5;
      });

      c2y += 1.5;
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.45);
      doc.rect(this.MARGIN_LEFT, card2StartY, this.USABLE_WIDTH, c2y - card2StartY);
    }

    recordFooter('Ende von Teil 2');

    // =========================================================================
    // SPRECHEN PAGE 4: TEIL 3 & OFFIZIELLE BEWERTUNG (PRÜFUNGSKOMMISSION)
    // =========================================================================
    const teil3 = exam.sprechenTeile[2];
    doc.addPage();
    y = this.drawOsdSprechenMasthead(
      doc,
      `${(teil3?.title || 'TEIL 3: BITTEN & PLANEN').toUpperCase()} · ${exam.serialNumber}`
    );

    if (teil3) {
      const card3StartY = y;
      let c3y =
        this.drawDarkCardHeader(
          doc,
          y,
          `${teil3.title.toUpperCase()} (ca. ${teil3.durationMinutes} Min. · max. 35 Punkte)`
        ) + 5.5;

      // Inset Slate Context Sub-Box (matching Page 4 of reference PDF)
      const insetLines = doc.splitTextToSize(teil3.promptContent, this.USABLE_WIDTH - 16);
      const insetH = 14 + insetLines.length * 4;
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.3);
      doc.rect(this.MARGIN_LEFT + 4, c3y, this.USABLE_WIDTH - 8, insetH, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(71, 85, 105);
      doc.text(
        'Partner-Interaktion: Rückmeldung geben & Anschlussfrage stellen',
        this.MARGIN_LEFT + 7.5,
        c3y + 5.2
      );
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(`Auftrag: ${teil3.instruction}`, this.MARGIN_LEFT + 7.5, c3y + 9.8);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      doc.setTextColor(15, 23, 42);
      doc.text(insetLines, this.MARGIN_LEFT + 7.5, c3y + 15.2);

      c3y += insetH + 5.5;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(15, 23, 42);
      doc.text('IHRE AUFGABE & IMPULSPUNKTE:', this.MARGIN_LEFT + 4.5, c3y);
      c3y += 5.2;

      teil3.bulletPoints.forEach((bp, idx) => {
        const badgeX = this.MARGIN_LEFT + 6.5;
        const badgeY = c3y - 1.1;
        doc.setFillColor(15, 23, 42);
        doc.circle(badgeX, badgeY, 2.0, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(255, 255, 255);
        doc.text(String(idx + 1), badgeX, badgeY + 0.85, { align: 'center' });

        const bpLines = doc.splitTextToSize(bp, this.USABLE_WIDTH - 16);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.3);
        doc.setTextColor(15, 23, 42);
        doc.text(bpLines, this.MARGIN_LEFT + 11, c3y);
        c3y += bpLines.length * 4 + 2;
      });

      c3y += 2;
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.45);
      doc.rect(this.MARGIN_LEFT, card3StartY, this.USABLE_WIDTH, c3y - card3StartY);
      y = c3y + 7;
    }

    // Preparation notes for Q&A (expanded to utilize available page space above rubric)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text('NOTIZEN FÜR RÜCKMELDUNG & ANSCHLUSSFRAGEN (TEIL 3):', this.MARGIN_LEFT, y);
    y += 3;
    const qaRowH = 9.2;
    const availQaH = Math.max(55, 220 - y);
    const qaRows = Math.max(6, Math.min(10, Math.floor(availQaH / qaRowH)));
    const qaBoxH = qaRows * qaRowH;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, qaBoxH);
    for (let r = 1; r <= qaRows; r++) {
      const ry = y + r * qaRowH;
      if (r < qaRows) {
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.2);
        doc.line(this.MARGIN_LEFT, ry, this.MARGIN_RIGHT, ry);
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(148, 163, 184);
      doc.text(String(r), this.MARGIN_LEFT + 3.5, ry - 3.0);
    }
    y += qaBoxH + 5;

    // Official Examiner Rubric Box (pinned cleanly near bottom)
    const rubricY = Math.max(y, 224);
    const rubricH = 51;
    if (rubricY + rubricH > 279) {
      recordFooter('Weiter zur Bewertung');
      doc.addPage();
      y = this.drawOsdSprechenMasthead(
        doc,
        `BEWERTUNGSBOGEN SPRECHEN · ${exam.serialNumber}`
      );
    }
    const finalRubricY = rubricY + rubricH > 279 ? y : rubricY;
    let ry =
      this.drawDarkCardHeader(
        doc,
        finalRubricY,
        'BEWERTUNG SPRECHEN · NUR FÜR DIE PRÜFUNGSKOMMISSION (OFFICIAL USE ONLY):'
      ) + 5;

    SPRECHEN_RUBRIC_ROWS.forEach((row) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(15, 23, 42);
      doc.text(`${row.part}:`, this.MARGIN_LEFT + 4.5, ry);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(30, 41, 59);
      doc.text(row.criteria, this.MARGIN_LEFT + 34, ry);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(`= ${row.total}`, this.MARGIN_RIGHT - 4.5, ry, { align: 'right' });
      ry += 5.4;
    });

    ry += 1;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.line(this.MARGIN_LEFT + 4, ry, this.MARGIN_RIGHT - 4, ry);
    ry += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(
      'GESAMTERGEBNIS: [      / 100 Punkte]    STATUS:   [   ] BESTANDEN (ab 60 P.)   [   ] NICHT BESTANDEN',
      this.MARGIN_LEFT + 4.5,
      ry
    );
    ry += 6.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(71, 85, 105);
    doc.text(
      'Prüfer/-in 1: _____________________________     Prüfer/-in 2: _____________________________     Datum: ______________',
      this.MARGIN_LEFT + 4.5,
      ry
    );

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.45);
    doc.rect(this.MARGIN_LEFT, finalRubricY, this.USABLE_WIDTH, ry - finalRubricY + 4);

    recordFooter('Ende des Moduls Sprechen');
  }

  /**
   * Generates a single standalone official student-ready PDF Blob for an individual exam set (no answers)
   */
  public static generateExamPdfBlob(
    exam: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    _includeAnswers: boolean = false
  ): Blob {
    if (scope === 'ANSWER_KEY') {
      return this.generateSolutionPdfBlob(exam, 'FULL_BOOKLET', settings);
    }

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const osdFooters = new Map<number, OsdFooterMeta>();

    // Page 1: Merged Minimalistic Cover & Exam Overview (Titelblatt + Hinweise + Übersicht)
    this.renderSealedTitelblatt(doc, exam, scope, 1, osdFooters);

    doc.addPage();
    this.renderSprechen(doc, exam, false, 1, osdFooters);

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
    this.drawCornerMarks(doc);
    this.drawTricolorBar(doc, 10);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('AMTLICHE A1 MUSTERLÖSUNGEN & BEWERTUNGSSCHEMA', this.MARGIN_LEFT, 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    const scopeText =
      scope === 'ANSWER_KEY' || scope === 'FULL_BOOKLET' ? 'A1 SPRECHEN' : scope;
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
      scope === 'SPRECHEN' ||
      scope === 'OSD_SPRECHEN'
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
        'Modul Sprechen — Musterdialoge, Redemittel & ÖSD Bewertungsschema (100 P.)',
        this.MARGIN_LEFT,
        y
      );
      y += 6;

      exam.sprechenTeile.forEach((teil) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        const sampleLines = doc.splitTextToSize(teil.sampleDialogueOrSpeech, this.USABLE_WIDTH - 8);
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.6);
        const enLines = teil.sampleDialogueOrSpeechEn
          ? doc.splitTextToSize(teil.sampleDialogueOrSpeechEn, this.USABLE_WIDTH - 8)
          : [];
        const enHeight = enLines.length > 0 ? 7.5 + enLines.length * 3.5 : 0;
        const estimatedCardHeight = 14 + sampleLines.length * 3.7 + enHeight;

        if (y + estimatedCardHeight > this.BOTTOM_MARGIN) {
          doc.addPage();
          this.drawCornerMarks(doc);
          y = 20;
        }

        const headerStartY = y;
        let innerY = this.drawDarkCardHeader(doc, y, teil.title) + 4.5;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(30, 41, 59);
        doc.text(sampleLines, this.MARGIN_LEFT + 4, innerY);
        innerY += sampleLines.length * 3.7 + 2.5;

        if (enLines.length > 0) {
          doc.setDrawColor(203, 213, 225);
          doc.setLineWidth(0.2);
          doc.line(this.MARGIN_LEFT + 4, innerY, this.MARGIN_RIGHT - 4, innerY);
          innerY += 3.8;

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.2);
          doc.setTextColor(71, 85, 105);
          doc.text('English Translation:', this.MARGIN_LEFT + 4, innerY);
          innerY += 3.6;

          doc.setFont('helvetica', 'italic');
          doc.setFontSize(7.6);
          doc.setTextColor(71, 85, 105);
          doc.text(enLines, this.MARGIN_LEFT + 4, innerY);
          innerY += enLines.length * 3.5 + 1.5;
        }

        innerY += 1.5;
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.4);
        doc.rect(this.MARGIN_LEFT, headerStartY, this.USABLE_WIDTH, innerY - headerStartY);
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
        this.drawDarkCardHeader(
          doc,
          y,
          'BEWERTUNG SPRECHEN · NUR FÜR DIE PRÜFUNGSKOMMISSION (OFFICIAL USE ONLY):'
        ) + 5;
      SPRECHEN_RUBRIC_ROWS.forEach((row) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.6);
        doc.setTextColor(15, 23, 42);
        doc.text(`${row.part}:`, this.MARGIN_LEFT + 4.5, ry);
        doc.setFont('helvetica', 'normal');
        doc.text(row.criteria, this.MARGIN_LEFT + 34, ry);
        doc.setFont('helvetica', 'bold');
        doc.text(`= ${row.total}`, this.MARGIN_RIGHT - 4.5, ry, { align: 'right' });
        ry += 5.4;
      });
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.4);
      doc.rect(this.MARGIN_LEFT, rStart, this.USABLE_WIDTH, ry - rStart + 3);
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
    includeAnswers: boolean = false
  ): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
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
    doc.text('A1 GERMAN EXAMS — GOETHE & ÖSD ZERTIFIKAT A1', 105, 45, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Gemeinsamer europäischer Referenzrahmen für Sprachen (CEFR A1)', 105, 52, {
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
        scope === 'ANSWER_KEY' ? 'Lösungen & Bewertung (A1 Sprechen)' : scopeLabel
      } (Goethe / ÖSD Zertifikat A1 Standard)`,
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
    doc.text('Inhaltsverzeichnis der Prüfungssätze:', this.MARGIN_LEFT, 185);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);

    let tocY = 192;
    examSets.forEach((e, idx) => {
      doc.text(
        `Satz ${idx + 1} (${e.serialNumber}): ${e.title.slice(0, 62)}`,
        this.MARGIN_LEFT + 4,
        tocY
      );
      tocY += 5.5;
    });

    // Render each exam set starting on page 2
    examSets.forEach((exam, index) => {
      doc.addPage();
      if (scope === 'ANSWER_KEY') {
        this.renderSolutionContent(doc, exam, 'ANSWER_KEY');
        return;
      }

      this.renderSealedTitelblatt(doc, exam, scope, index + 1, osdFooters);

      doc.addPage();
      this.renderSprechen(doc, exam, false, index + 1, osdFooters);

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
