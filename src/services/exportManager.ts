import JSZip from 'jszip';
import {
  getTeil2TopicLabel,
  SPRECHEN_FOLIEN,
  SPRECHEN_OVERVIEW_ROWS,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import { PdfGenerator } from './pdfGenerator';
import { AppExamSettings, DownloadResult, ExamSet, ExportScope } from '../types/exam';

export class ExamExportManager {
  private static readonly OSD_SPRECHEN_CSS = `
    .osd-page {
      position: relative;
      background: #ffffff;
      max-width: 780px;
      margin: 0 auto 30px auto;
      padding: 16px 18px 18px 18px;
      color: #0f172a;
      font-family: Arial, Helvetica, sans-serif;
    }
    .osd-reg-mark {
      position: absolute;
      width: 10px;
      height: 10px;
      background: #0f172a;
    }
    .osd-reg-tl { top: 0; left: 0; }
    .osd-reg-tr { top: 0; right: 0; }
    .osd-reg-bl { bottom: 0; left: 0; }
    .osd-reg-br { bottom: 0; right: 0; }
    .osd-masthead-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
    }
    .osd-masthead-table td {
      vertical-align: middle;
      padding: 2px 0;
    }
    .osd-wordmark {
      font-size: 18pt;
      font-weight: 900;
      color: #0b4f8a;
      line-height: 1;
      letter-spacing: -0.5px;
    }
    .osd-form-code {
      font-size: 7.5pt;
      color: #64748b;
      display: block;
      margin-top: 2px;
    }
    .osd-center-bar {
      background: #0f172a;
      color: #ffffff;
      font-size: 9pt;
      font-weight: bold;
      text-align: center;
      padding: 6px 14px;
      letter-spacing: 0.2px;
    }
    .osd-gi-brand {
      font-size: 10.5pt;
      font-weight: 900;
      color: #0f172a;
      text-align: right;
      line-height: 1.1;
    }
    .osd-gi-cert {
      font-size: 7.5pt;
      font-weight: bold;
      color: #0d9488;
      text-align: right;
      letter-spacing: 0.4px;
      margin-top: 2px;
    }
    .osd-breadcrumb {
      border-top: 1.5px solid #0f172a;
      padding-top: 6px;
      margin-bottom: 14px;
      font-size: 8.5pt;
      font-weight: bold;
      color: #334155;
      letter-spacing: 0.4px;
      text-transform: uppercase;
    }
    .osd-hero-banner {
      background: #0f172a;
      color: #ffffff;
      padding: 16px 20px;
      margin-bottom: 14px;
    }
    .osd-hero-title {
      font-size: 16pt;
      font-weight: 900;
      letter-spacing: 0.4px;
      color: #ffffff;
      margin: 0 0 4px 0;
    }
    .osd-hero-sub {
      font-size: 10.5pt;
      color: #cbd5e1;
      margin: 0 0 6px 0;
    }
    .osd-hero-meta {
      font-size: 9pt;
      font-weight: bold;
      color: #f59e0b;
      margin: 0;
    }
    .osd-timing-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #0f172a;
      background: #f8fafc;
      margin-bottom: 14px;
    }
    .osd-timing-table td {
      border-right: 1px solid #cbd5e1;
      padding: 8px 12px;
      width: 33.33%;
      vertical-align: top;
    }
    .osd-timing-table td:last-child {
      border-right: none;
    }
    .osd-timing-kicker {
      font-size: 7.5pt;
      font-weight: bold;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      margin-bottom: 3px;
    }
    .osd-timing-val {
      font-size: 9.5pt;
      font-weight: bold;
      color: #0f172a;
    }
    .osd-card {
      border: 1.5px solid #0f172a;
      background: #ffffff;
      margin-bottom: 14px;
    }
    .osd-q-item {
      page-break-inside: avoid;
    }
    .osd-card-header {
      background: #0f172a;
      color: #ffffff;
      padding: 7px 14px;
      font-size: 9.5pt;
      font-weight: bold;
      letter-spacing: 0.3px;
    }
    .osd-card-body {
      padding: 13px 16px;
      font-size: 9.5pt;
      line-height: 1.42;
      color: #1e293b;
    }
    .osd-section-label {
      font-size: 8.5pt;
      font-weight: bold;
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      margin: 0 0 5px 0;
    }
    .osd-reg-list {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .osd-reg-list li {
      margin-bottom: 6px;
      font-size: 9pt;
      line-height: 1.38;
      color: #1e293b;
    }
    .osd-overview-box {
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      padding: 12px 14px;
      margin-bottom: 14px;
      page-break-inside: avoid;
    }
    .osd-overview-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.8pt;
      margin-top: 6px;
    }
    .osd-overview-table th {
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: left;
      font-weight: bold;
      color: #0f172a;
    }
    .osd-overview-table td {
      border-bottom: 1px solid #e2e8f0;
      padding: 6px 8px;
      color: #1e293b;
    }
    .osd-point-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
    }
    .osd-point-table td {
      padding: 4px 0;
      vertical-align: top;
    }
    .osd-num-badge {
      display: inline-block;
      width: 18px;
      height: 18px;
      line-height: 18px;
      text-align: center;
      border-radius: 50%;
      background: #0f172a;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: bold;
    }
    .osd-hint-line {
      border-top: 1px solid #e2e8f0;
      margin-top: 10px;
      padding-top: 8px;
      font-size: 8.5pt;
      font-style: italic;
      color: #475569;
    }
    .osd-inset-box {
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      padding: 10px 14px;
      margin-bottom: 12px;
      font-size: 9.2pt;
      line-height: 1.4;
    }
    .osd-notes-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #0f172a;
      margin-bottom: 14px;
    }
    .osd-notes-table td {
      border-bottom: 1px solid #cbd5e1;
      height: 31px;
      padding: 3px 8px;
      font-size: 8pt;
      color: #94a3b8;
    }
    .osd-notes-table tr:last-child td {
      border-bottom: none;
    }
    .osd-slide-card {
      border: 1px solid #0f172a;
      background: #ffffff;
      margin-bottom: 8px;
      page-break-inside: avoid;
    }
    .osd-slide-head {
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
      padding: 5px 10px;
      font-size: 9pt;
      font-weight: bold;
      color: #0f172a;
    }
    .osd-slide-body {
      padding: 6px 12px 9px 12px;
    }
    .osd-slide-cue {
      font-size: 8.3pt;
      font-style: italic;
      color: #475569;
      margin: 0 0 4px 0;
    }
    .osd-slide-line {
      border-bottom: 1px dashed #cbd5e1;
      height: 22px;
      font-size: 8pt;
      color: #64748b;
    }
    .osd-rubric-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.8pt;
    }
    .osd-rubric-table td {
      padding: 4px 0;
      color: #1e293b;
    }
    .osd-rubric-summary {
      border-top: 1px solid #cbd5e1;
      margin-top: 8px;
      padding-top: 8px;
      font-size: 8.8pt;
      font-weight: bold;
      color: #0f172a;
    }
    .osd-rubric-sign {
      margin-top: 8px;
      font-size: 8.3pt;
      color: #475569;
    }
    .osd-footer-table {
      width: 100%;
      border-collapse: collapse;
      border-top: 1px solid #cbd5e1;
      margin-top: 16px;
      padding-top: 6px;
      font-size: 8pt;
      color: #64748b;
    }
    .osd-footer-table td {
      padding-top: 6px;
    }
    .osd-ribbon-bar {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #0f172a;
      background: #f1f5f9;
      margin-bottom: 16px;
      font-size: 8.2pt;
      font-weight: bold;
    }
    .osd-ribbon-bar td {
      padding: 6px 10px;
    }
    .osd-crest-wrap {
      text-align: center;
      margin: 12px auto 16px auto;
    }
    .osd-crest-table {
      margin: 0 auto;
      width: 195px;
      border-collapse: collapse;
      border: 2.5px solid #0f172a;
      background: #ffffff;
    }
    .osd-crest-top {
      background: #0f172a;
      color: #ffffff;
      font-size: 7.5pt;
      font-weight: bold;
      letter-spacing: 0.8px;
      padding: 5px 8px;
      text-align: center;
    }
    .osd-crest-level {
      font-size: 32pt;
      font-weight: 900;
      color: #0b4f8a;
      letter-spacing: -0.5px;
      padding: 12px 8px;
      text-align: center;
      line-height: 1;
    }
    .osd-crest-bottom {
      background: #f59e0b;
      color: #0f172a;
      font-size: 7.5pt;
      font-weight: 900;
      letter-spacing: 0.6px;
      padding: 4px 8px;
      text-align: center;
    }
    .osd-candidate-table {
      width: 100%;
      border-collapse: collapse;
    }
    .osd-candidate-table td {
      width: 50%;
      padding: 8px 10px 10px 10px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
    }
    .osd-candidate-table tr:last-child td {
      border-bottom: none;
    }
    .osd-cand-label {
      font-size: 8pt;
      font-weight: bold;
      color: #334155;
      margin-bottom: 10px;
      display: block;
    }
    .osd-cand-line {
      border-bottom: 1px solid #64748b;
      height: 18px;
    }
    .osd-char-box {
      display: inline-block;
      width: 17px;
      height: 20px;
      border: 1.2px solid #0f172a;
      background: #ffffff;
      margin-right: 3px;
      vertical-align: middle;
    }
    .osd-char-dot {
      display: inline-block;
      font-weight: bold;
      font-size: 10pt;
      color: #0f172a;
      margin: 0 3px 0 0;
      vertical-align: bottom;
    }
    .osd-seal-warning {
      border: 2.5px solid #0f172a;
      background: #fffbeb;
      padding: 12px 14px;
      margin-top: 16px;
      page-break-inside: avoid;
    }
    .osd-seal-warning-table {
      width: 100%;
      border-collapse: collapse;
    }
    .osd-seal-icon {
      width: 28px;
      height: 28px;
      background: #0f172a;
      color: #f59e0b;
      font-weight: 900;
      font-size: 13pt;
      text-align: center;
      line-height: 28px;
    }
  `;

  private static buildOsdTitelblattPageHtml(
    examSet: ExamSet,
    scope: ExportScope,
    setIndex: number = 1,
    startWithBreak: boolean = false,
    totalPagesLabel?: number
  ): string {
    const isOsd = scope === 'OSD_SPRECHEN';
    const scopeShort = isOsd ? 'ÖSD Sprechen' : 'Modul Sprechen';
    const scopeModuleLabel = isOsd
      ? '&Ouml;SD ZERTIFIKAT A1 &mdash; MODUL SPRECHEN'
      : 'MODUL SPRECHEN (M&Uuml;NDLICHER AUSDRUCK)';
    const formCode = SPRECHEN_TIMING.osdCode;
    const versionCode = SPRECHEN_TIMING.versionCode;
    const timingVal = `ca. ${SPRECHEN_TIMING.examMinutes} Minuten (3 Teile)`;
    const pointsVal = `${SPRECHEN_TIMING.totalPoints} Punkte (ab ${SPRECHEN_TIMING.passingPoints} P. bestanden)`;

    const conciseRules = [
      '<strong>Pr&uuml;fungsformat A1:</strong> Die m&uuml;ndliche Pr&uuml;fung umfasst 3 Teile (Sich vorstellen, Informationen erfragen/geben bzw. Bildimpuls, Bitten/Planen).',
      '<strong>Vortragsweise:</strong> Sprechen Sie freundlich, deutlich und in vollst&auml;ndigen, einfachen A1-S&auml;tzen mit Ihrer Gespr&auml;chspartnerin / Ihrem Gespr&auml;chspartner.',
      '<strong>Reglement:</strong> W&ouml;rterb&uuml;cher, Mobiltelefone, Smartwatches und sonstige Hilfsmittel sind nicht gestattet.',
    ];

    const overviewRows = SPRECHEN_OVERVIEW_ROWS.map((r) => ({
      part: r.part,
      format: r.taskFormat,
      detail: r.focus,
      duration: r.duration,
      points: r.maxPoints,
    }));

    const charBoxes = (count: number) =>
      Array.from({ length: count }, () => `<span class="osd-char-box">&nbsp;</span>`).join('');
    const dateBoxes = () =>
      `${charBoxes(2)}<span class="osd-char-dot">.</span>${charBoxes(2)}<span class="osd-char-dot">.</span>${charBoxes(4)}`;

    const pageFooterRight = totalPagesLabel
      ? `Seite 1 von ${totalPagesLabel}`
      : 'Titelblatt &middot; Seite 1';

    return `
      <!-- MERGED PAGE 1: MINIMALISTIC TITELBLATT, TEILNEHMERDATEN & PRÜFUNGSÜBERSICHT -->
      <div class="osd-page ${startWithBreak ? 'page-break-before' : ''}">
        <div class="osd-reg-mark osd-reg-tl"></div>
        <div class="osd-reg-mark osd-reg-tr"></div>
        <div class="osd-reg-mark osd-reg-bl"></div>
        <div class="osd-reg-mark osd-reg-br"></div>
        <table class="osd-masthead-table">
          <tr>
            <td style="width: 24%;">
              <span class="osd-wordmark">&ouml;sd</span>
              <span class="osd-form-code">${formCode}</span>
            </td>
            <td style="width: 52%;">
              <div class="osd-center-bar">Goethe-Zertifikat A1 / &Ouml;SD A1 &middot; ${scopeShort}</div>
            </td>
            <td style="width: 24%;">
              <div class="osd-gi-brand">GOETHE-INSTITUT</div>
              <div class="osd-gi-cert">ZERTIFIZIERT &middot; CEFR A1</div>
            </td>
          </tr>
        </table>
        <div class="osd-breadcrumb">TITELBLATT &amp; PR&Uuml;FUNGS&Uuml;BERSICHT &middot; SATZ ${setIndex} &middot; ${examSet.serialNumber}</div>

        <!-- Compact Header Banner with A1 Badge -->
        <div class="osd-hero-banner" style="padding: 12px 16px; margin-bottom: 10px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <div class="osd-hero-title" style="font-size: 14.5pt; margin-bottom: 3px;">GOETHE-ZERTIFIKAT A1 / &Ouml;SD ZERTIFIKAT A1</div>
                <div class="osd-hero-meta" style="font-size: 8.8pt;">${scopeModuleLabel} &middot; ${examSet.serialNumber} &middot; Thema: ${examSet.theme}</div>
              </td>
              <td style="width: 62px; text-align: right; vertical-align: middle;">
                <div style="display: inline-block; border: 2px solid #f59e0b; padding: 5px 12px; font-size: 13pt; font-weight: 900; color: #ffffff;">A1</div>
              </td>
            </tr>
          </table>
        </div>

        <!-- Compact Candidate Details (Teilnehmerdaten) -->
        <div class="osd-card" style="margin-bottom: 10px;">
          <div class="osd-card-header" style="padding: 5px 12px; font-size: 8.5pt;">TEILNEHMERDATEN &middot; BITTE VOR PR&Uuml;FUNGSBEGINN IN DRUCKSCHRIFT AUSF&Uuml;LLEN:</div>
          <div class="osd-card-body" style="padding: 4px 8px;">
            <table class="osd-candidate-table">
              <tr>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Familienname / Nachname:</span>
                  <div class="osd-cand-line" style="height: 14px;"></div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Vorname(n):</span>
                  <div class="osd-cand-line" style="height: 14px;"></div>
                </td>
              </tr>
              <tr>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 5px;">Teilnehmernummer (ID):</span>
                  <div>${charBoxes(8)}</div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 5px;">Geburtsdatum (TT.MM.JJJJ):</span>
                  <div>${dateBoxes()}</div>
                </td>
              </tr>
              <tr>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Pr&uuml;fungszentrum / Pr&uuml;fungsdatum:</span>
                  <div class="osd-cand-line" style="height: 14px;"></div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Unterschrift Teilnehmer/-in:</span>
                  <div class="osd-cand-line" style="height: 14px;"></div>
                </td>
              </tr>
            </table>
          </div>
        </div>

        <!-- Compact 3-Column Timing Summary Strip -->
        <table class="osd-timing-table" style="margin-bottom: 10px;">
          <tr>
            <td style="padding: 6px 10px;">
              <div class="osd-timing-kicker">Arbeitszeit</div>
              <div class="osd-timing-val" style="font-size: 8.8pt;">${timingVal}</div>
            </td>
            <td style="padding: 6px 10px;">
              <div class="osd-timing-kicker">Bewertung &amp; Ziel</div>
              <div class="osd-timing-val" style="font-size: 8.8pt;">${pointsVal}</div>
            </td>
            <td style="padding: 6px 10px;">
              <div class="osd-timing-kicker">Hilfsmittel</div>
              <div class="osd-timing-val" style="font-size: 8.8pt;">Keine Hilfsmittel erlaubt</div>
            </td>
          </tr>
        </table>

        <!-- Concise Examination Rules -->
        <div class="osd-card" style="margin-bottom: 10px;">
          <div class="osd-card-header" style="padding: 5px 12px; font-size: 8.5pt;">WICHTIGE PR&Uuml;FUNGSHINWEISE:</div>
          <div class="osd-card-body" style="padding: 7px 12px;">
            <ul class="osd-reg-list">
              ${conciseRules.map((item) => `<li style="margin-bottom: 3px; font-size: 8.5pt;">&bull; ${item}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Compact Exam Overview Table -->
        <div class="osd-overview-box" style="padding: 8px 12px; margin-bottom: 10px;">
          <div class="osd-section-label" style="font-size: 8pt; margin-bottom: 4px;">
            ${isOsd ? '&Uuml;BERSICHT &Ouml;SD SPRECHEN EXAMS (A1):' : '&Uuml;BERSICHT DER SPRECHTEILE (A1):'}
          </div>
          <table class="osd-overview-table" style="font-size: 8.2pt; margin-top: 2px;">
            <thead>
              <tr>
                <th style="padding: 4px 6px;">Teil</th>
                <th style="padding: 4px 6px;">Aufgabenformat</th>
                <th style="padding: 4px 6px;">Durchf&uuml;hrung</th>
                <th style="padding: 4px 6px;">Dauer</th>
                <th style="padding: 4px 6px; text-align: right;">Punkte</th>
              </tr>
            </thead>
            <tbody>
              ${overviewRows
                .map(
                  (r) => `
                <tr>
                  <td style="padding: 4px 6px;"><strong>${r.part}</strong></td>
                  <td style="padding: 4px 6px;">${r.format}</td>
                  <td style="padding: 4px 6px;">${r.detail}</td>
                  <td style="padding: 4px 6px;">${r.duration}</td>
                  <td style="padding: 4px 6px; text-align: right;"><strong>${r.points}</strong></td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <!-- Minimal Bottom Seal Warning Notice -->
        <div class="osd-seal-warning" style="padding: 8px 12px; margin-top: 8px; border-width: 1.5px;">
          <table class="osd-seal-warning-table">
            <tr>
              <td style="width: 30px; vertical-align: middle;">
                <div class="osd-seal-icon" style="width: 22px; height: 22px; line-height: 22px; font-size: 11pt;">!</div>
              </td>
              <td style="vertical-align: middle;">
                <div style="font-size: 9pt; font-weight: 900; color: #0f172a; margin-bottom: 2px;">
                  Dieses Aufgabenheft bitte erst nach Aufforderung durch die Pr&uuml;fungsaufsicht umbl&auml;ttern!
                </div>
                <div style="font-size: 7.8pt; color: #334155;">
                  Vollst&auml;ndigkeit pr&uuml;fen &middot; Mobiltelefone, Smartwatches und andere elektronische Ger&auml;te sind ausgeschaltet abzugeben.
                </div>
              </td>
            </tr>
          </table>
        </div>

        <table class="osd-footer-table" style="margin-top: 10px;">
          <tr>
            <td style="width: 34%; text-align: left;">${versionCode} &middot; ${examSet.serialNumber}</td>
            <td style="width: 36%; text-align: center; font-style: italic;">Aufgabenheft erst nach Aufforderung umbl&auml;ttern</td>
            <td style="width: 30%; text-align: right; font-weight: bold; color: #334155;">${pageFooterRight}</td>
          </tr>
        </table>
      </div>
    `;
  }

  private static buildOsdSprechenPagesHtml(
    examSet: ExamSet,
    _setIndex: number = 1,
    startWithBreak: boolean = false,
    _includeAnswers: boolean = false,
    pageOffset: number = 0,
    totalPagesCount: number = 3
  ): string {
    const teil1 = examSet.sprechenTeile[0];
    const teil2 = examSet.sprechenTeile[1];
    const teil3 = examSet.sprechenTeile[2];

    const renderMasthead = (breadcrumb: string) => `
      <div class="osd-reg-mark osd-reg-tl"></div>
      <div class="osd-reg-mark osd-reg-tr"></div>
      <div class="osd-reg-mark osd-reg-bl"></div>
      <div class="osd-reg-mark osd-reg-br"></div>
      <table class="osd-masthead-table">
        <tr>
          <td style="width: 24%;">
            <span class="osd-wordmark">&ouml;sd</span>
            <span class="osd-form-code">${SPRECHEN_TIMING.osdCode}</span>
          </td>
          <td style="width: 52%;">
            <div class="osd-center-bar">Goethe-Zertifikat A1 / &Ouml;SD A1 &middot; Modul Sprechen</div>
          </td>
          <td style="width: 24%;">
            <div class="osd-gi-brand">GOETHE-INSTITUT</div>
            <div class="osd-gi-cert">ZERTIFIZIERT &middot; CEFR A1</div>
          </td>
        </tr>
      </table>
      <div class="osd-breadcrumb">${breadcrumb}</div>
    `;

    const renderFooter = (centerNote: string, pageLabel: string) => `
      <table class="osd-footer-table">
        <tr>
          <td style="width: 34%; text-align: left;">${SPRECHEN_TIMING.versionCode} &middot; ${examSet.serialNumber}</td>
          <td style="width: 36%; text-align: center; font-style: italic;">${centerNote}</td>
          <td style="width: 30%; text-align: right; font-weight: bold; color: #334155;">${pageLabel}</td>
        </tr>
      </table>
    `;

    const renderNotesRows = (rows: number) =>
      Array.from({ length: rows }, (_, idx) => `
        <tr>
          <td style="width: 28px; text-align: center; border-right: 1px solid #cbd5e1; color: #64748b; font-weight: bold;">${idx + 1}</td>
          <td></td>
        </tr>
      `).join('');

    return `
      <!-- SPRECHEN TEIL 1 -->
      ${
        teil1
          ? `
        <div class="osd-page ${startWithBreak ? 'page-break-before' : ''}">
          ${renderMasthead(`${teil1.title.toUpperCase()} &middot; ${examSet.serialNumber}`)}

          <div class="osd-card">
            <div class="osd-card-header">${teil1.title.toUpperCase()} (ca. ${teil1.durationMinutes} Min. &middot; max. 30 Punkte)</div>
            <div class="osd-card-body">
              <div class="osd-section-label">SITUATION &amp; KONTEXT:</div>
              <p style="margin: 0 0 12px 0;">${teil1.promptContent}</p>

              <div class="osd-section-label">LEITPUNKTE &ndash; Alle Punkte besprechen:</div>
              <table class="osd-point-table">
                ${teil1.bulletPoints
                  .map(
                    (bp, idx) => `
                  <tr>
                    <td style="width: 26px;"><span class="osd-num-badge">${idx + 1}</span></td>
                    <td style="font-weight: bold; color: #0f172a; font-size: 9.5pt;">${bp}</td>
                  </tr>
                `
                  )
                  .join('')}
              </table>

              <div class="osd-hint-line">
                Hinweis: ${teil1.instruction}
              </div>
            </div>
          </div>

          <div class="osd-section-label" style="margin-top: 12px;">NOTIZEN TEIL 1 (Stichpunkte):</div>
          <table class="osd-notes-table">
            ${renderNotesRows(14)}
          </table>

          ${renderFooter('Ende von Teil 1', `Seite ${1 + pageOffset} von ${totalPagesCount}`)}
        </div>
      `
          : ''
      }

      <!-- SPRECHEN TEIL 2 (5 FOLIEN) -->
      ${
        teil2
          ? `
        <div class="osd-page page-break-before">
          ${renderMasthead(`${teil2.title.toUpperCase()} &middot; ${examSet.serialNumber}`)}

          <div class="osd-card">
            <div class="osd-card-header">${teil2.title.toUpperCase()} (ca. ${teil2.durationMinutes} Min. &middot; max. 35 Punkte)</div>
            <div class="osd-card-body">
              <div class="osd-inset-box">
                <div class="osd-section-label" style="margin-bottom: 6px;">THEMENWAHL (W&auml;hlen Sie Thema A oder Thema B):</div>
                <div style="margin-bottom: 6px; font-size: 9.5pt; line-height: 1.45;">
                  <div><strong>&#x25A1; Thema A: ${getTeil2TopicLabel(teil2, examSet.theme)}</strong></div>
                  <div style="margin-top: 2px;">&#x25A1; Thema B: Alltag &amp; Gesellschaft (Alternativthema)</div>
                </div>
                <div style="font-size: 8.5pt; color: #475569; font-style: italic;">${teil2.promptContent}</div>
              </div>

              <div class="osd-section-label">STRUKTUR (5 PUNKTE):</div>
              ${SPRECHEN_FOLIEN.map(
                (folie) => `
                <div class="osd-slide-card">
                  <div class="osd-slide-head">
                    <span class="osd-num-badge" style="margin-right: 7px;">${folie.folieNumber}</span>
                    <span>${folie.title}</span>
                  </div>
                  <div class="osd-slide-body">
                    <p class="osd-slide-cue">${folie.cue}</p>
                    <div class="osd-slide-line">Notizen:</div>
                    <div class="osd-slide-line"></div>
                    <div class="osd-slide-line"></div>
                  </div>
                </div>
              `
              ).join('')}
            </div>
          </div>

          ${renderFooter('Ende von Teil 2', `Seite ${2 + pageOffset} von ${totalPagesCount}`)}
        </div>
      `
          : ''
      }

      <!-- SPRECHEN TEIL 3 & OFFIZIELLE BEWERTUNG -->
      <div class="osd-page page-break-before">
        ${renderMasthead(`${(teil3?.title || 'TEIL 3: BITTEN & PLANEN').toUpperCase()} &middot; ${examSet.serialNumber}`)}

        ${
          teil3
            ? `
          <div class="osd-card">
            <div class="osd-card-header">${teil3.title.toUpperCase()} (ca. ${teil3.durationMinutes} Min. &middot; max. 35 Punkte)</div>
            <div class="osd-card-body">
              <div class="osd-inset-box">
                <div style="font-weight: bold; color: #475569; font-size: 8.8pt; margin-bottom: 3px;">Partner-Interaktion: R&uuml;ckmeldung geben &amp; Anschlussfrage stellen</div>
                <div style="color: #64748b; font-size: 8.5pt; margin-bottom: 6px;">Auftrag: ${teil3.instruction}</div>
                <div style="color: #0f172a;">${teil3.promptContent}</div>
              </div>

              <div class="osd-section-label">IHRE AUFGABE &amp; IMPULSPUNKTE:</div>
              <table class="osd-point-table">
                ${teil3.bulletPoints
                  .map(
                    (bp, idx) => `
                  <tr>
                    <td style="width: 26px;"><span class="osd-num-badge">${idx + 1}</span></td>
                    <td style="color: #0f172a; font-size: 9.2pt;">${bp}</td>
                  </tr>
                `
                  )
                  .join('')}
              </table>
            </div>
          </div>
        `
            : ''
        }

        <div class="osd-section-label">NOTIZEN F&Uuml;R R&Uuml;CKMELDUNG &amp; ANSCHLUSSFRAGEN (TEIL 3):</div>
        <table class="osd-notes-table">
          ${renderNotesRows(9)}
        </table>

        <div class="osd-card">
          <div class="osd-card-header">BEWERTUNG SPRECHEN &middot; NUR F&Uuml;R DIE PR&Uuml;FUNGSKOMMISSION (OFFICIAL USE ONLY):</div>
          <div class="osd-card-body">
            <table class="osd-rubric-table">
              ${SPRECHEN_RUBRIC_ROWS.map(
                (r) => `
                <tr>
                  <td style="width: 145px; font-weight: bold;">${r.part}:</td>
                  <td>${r.criteria}</td>
                  <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${r.total}</td>
                </tr>
              `
              ).join('')}
            </table>
            <div class="osd-rubric-summary">
              GESAMTERGEBNIS: [&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 100 Punkte] &nbsp;&nbsp;&nbsp;
              STATUS: [&nbsp;&nbsp;] BESTANDEN (ab 60 P.) &nbsp;&nbsp; [&nbsp;&nbsp;] NICHT BESTANDEN
            </div>
            <div class="osd-rubric-sign">
              Pr&uuml;fer/-in 1: ___________________________ &nbsp;&nbsp;&nbsp;
              Pr&uuml;fer/-in 2: ___________________________ &nbsp;&nbsp;&nbsp;
              Datum: ______________
            </div>
          </div>
        </div>

        ${renderFooter('Ende des Moduls Sprechen', `Seite ${3 + pageOffset} von ${totalPagesCount}`)}
      </div>
    `;
  }

  /**
   * Generates formatted Word (.doc) file for download
   */
  public static downloadDocx(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const htmlContent = this.generateHtmlExport(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}_A1_German_Exams.doc`;

    const blob = new Blob([htmlContent], {
      type: 'application/msword;charset=utf-8',
    });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/msword',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads a direct binary vector PDF (.pdf) for an individual exam set using PdfGenerator
   */
  public static downloadDirectPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    _overrideIncludeAnswers?: boolean
  ): DownloadResult {
    const blob =
      scope === 'ANSWER_KEY'
        ? PdfGenerator.generateSolutionPdfBlob(examSet, 'FULL_BOOKLET', settings)
        : PdfGenerator.generateExamPdfBlob(examSet, scope, settings, false);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}_A1_German_Exams.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads a direct binary PDF (.pdf) containing official solutions, explanations & grading rubric
   */
  public static downloadSolutionPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const blob = PdfGenerator.generateSolutionPdfBlob(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}_Musterloesung_A1.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads a single consolidated Master Omnibus PDF (.pdf) containing selected exam sets
   */
  public static downloadOmnibusPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const blob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const fileName = `A1_German_Exams_Alle_${examSets.length}_${scopeLabel}_Gesamtausgabe.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Triggers an A4 Print preview to Save As PDF or print
   */
  public static printOrSaveA4Pdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const htmlContent = this.generateHtmlExport(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}_A1_German_Exams.pdf`;

    let printedViaFrame = false;
    try {
      let printFrame = document.getElementById('exam-print-iframe') as HTMLIFrameElement;
      if (!printFrame) {
        printFrame = document.createElement('iframe');
        printFrame.id = 'exam-print-iframe';
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '1px';
        printFrame.style.height = '1px';
        printFrame.style.opacity = '0.01';
        printFrame.style.pointerEvents = 'none';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
      }

      const frameDoc = printFrame.contentWindow?.document || printFrame.contentDocument;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlContent);
        frameDoc.close();
        setTimeout(() => {
          try {
            printFrame.contentWindow?.focus();
            printFrame.contentWindow?.print();
          } catch (e) {
            console.warn('Iframe print focus error', e);
          }
        }, 350);
        printedViaFrame = true;
      }
    } catch (e) {
      console.warn('Iframe printing error', e);
    }

    if (!printedViaFrame) {
      try {
        const fallbackBlob = new Blob([htmlContent], { type: 'application/pdf;charset=utf-8' });
        const fallbackUrl = URL.createObjectURL(fallbackBlob);
        const link = document.createElement('a');
        link.href = fallbackUrl;
        link.download = fileName;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.warn('Direct PDF trigger fallback note:', err);
      }
    }

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `A4 Druckdialog & PDF-Bereitstellung für ${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads standalone A4 HTML file for offline viewing and printing
   */
  public static downloadHtml(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const htmlContent = this.generateHtmlExport(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}_A1_German_Exams.html`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'text/html',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads formatted Word (.doc) file for a batch of exam sets
   */
  public static downloadModuleBatchDocx(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const htmlContent = this.generateBatchModuleHtml(examSets, scope, settings, overrideIncludeAnswers);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const fileName = `A1_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.doc`;

    const blob = new Blob([htmlContent], {
      type: 'application/msword;charset=utf-8',
    });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/msword',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Triggers an A4 Print preview to Save As PDF or prints a batch of exam sets
   */
  public static printOrSaveModuleBatchPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const htmlContent = this.generateBatchModuleHtml(examSets, scope, settings, overrideIncludeAnswers);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const fileName = `A1_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.pdf`;

    let printedViaFrame = false;
    try {
      let printFrame = document.getElementById('exam-print-iframe') as HTMLIFrameElement;
      if (!printFrame) {
        printFrame = document.createElement('iframe');
        printFrame.id = 'exam-print-iframe';
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '1px';
        printFrame.style.height = '1px';
        printFrame.style.opacity = '0.01';
        printFrame.style.pointerEvents = 'none';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
      }

      const frameDoc = printFrame.contentWindow?.document || printFrame.contentDocument;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlContent);
        frameDoc.close();
        setTimeout(() => {
          try {
            printFrame.contentWindow?.focus();
            printFrame.contentWindow?.print();
          } catch (e) {
            console.warn('Iframe print focus error', e);
          }
        }, 400);
        printedViaFrame = true;
      }
    } catch (e) {
      console.warn('Iframe printing error', e);
    }

    if (!printedViaFrame) {
      try {
        const fallbackBlob = new Blob([htmlContent], { type: 'application/pdf;charset=utf-8' });
        const fallbackUrl = URL.createObjectURL(fallbackBlob);
        const link = document.createElement('a');
        link.href = fallbackUrl;
        link.download = fileName;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.warn('Direct PDF trigger fallback note:', err);
      }
    }

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `A4 Druckdialog & PDF-Bereitstellung für ${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Downloads standalone A4 HTML file for a batch of exam sets
   */
  public static downloadModuleBatchHtml(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const htmlContent = this.generateBatchModuleHtml(examSets, scope, settings, overrideIncludeAnswers);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const fileName = `A1_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.html`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'text/html',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Generates a complete ZIP archive containing EXCLUSIVELY PDF files
   */
  public static async downloadModuleBatchZip(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): Promise<DownloadResult> {
    const zip = new JSZip();
    const scopeLabel =
      scope === 'FULL_BOOKLET'
        ? 'Komplett'
        : scope === 'ANSWER_KEY'
        ? 'Loesungen_Bewertung'
        : scope;

    // 1. Add Master Omnibus PDF containing all sets & model solutions
    const omnibusPdfBlob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    const omnibusBuffer = await omnibusPdfBlob.arrayBuffer();
    zip.file(
      `00_Gesamtausgabe_Alle_${examSets.length}_${scopeLabel}.pdf`,
      omnibusBuffer
    );

    // 2. Folder for Individual Exam Question Papers (EXCLUSIVELY PDF) unless scope is ANSWER_KEY
    if (scope !== 'ANSWER_KEY') {
      const examsFolder = zip.folder(`01_Pruefungsaufgaben_PDF`);
      for (let idx = 0; idx < examSets.length; idx++) {
        const exam = examSets[idx];
        const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const examPdfBlob = PdfGenerator.generateExamPdfBlob(exam, scope, settings, false);
        const buffer = await examPdfBlob.arrayBuffer();
        examsFolder?.file(
          `Satz_${numStr}_${exam.serialNumber}_${scopeLabel}.pdf`,
          buffer
        );
      }
    }

    // 3. Folder for Official Solutions & Evaluation Rubrics (EXCLUSIVELY PDF)
    if (scope === 'ANSWER_KEY' || overrideIncludeAnswers) {
      const answersFolder = zip.folder(
        scope === 'ANSWER_KEY'
          ? `01_Amtliche_Musterloesungen_und_Bewertung_PDF`
          : `02_Amtliche_Musterloesungen_PDF`
      );
      for (let idx = 0; idx < examSets.length; idx++) {
        const exam = examSets[idx];
        const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const solutionPdfBlob = PdfGenerator.generateSolutionPdfBlob(
          exam,
          scope === 'ANSWER_KEY' ? 'FULL_BOOKLET' : scope,
          settings
        );
        const buffer = await solutionPdfBlob.arrayBuffer();
        answersFolder?.file(
          `Loesung_Satz_${numStr}_${exam.serialNumber}_${scopeLabel}.pdf`,
          buffer
        );
      }
    }

    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `A1_German_Exams_Alle_${examSets.length}_${scopeLabel}_PDF_Paket.zip`;
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/zip',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  /**
   * Generates a single consolidated omnibus A4 document containing selected exam sets
   * with optional answer keys and model solutions included.
   */
  public static generateBatchModuleHtml(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): string {
    const hasBatchAnswers = scope === 'ANSWER_KEY' || overrideIncludeAnswers;
    const scopeLabel =
      scope === 'OSD_SPRECHEN'
        ? 'ÖSD SPRECHEN EXAMS (A1)'
        : scope === 'SPRECHEN'
        ? 'SPRECHEN (Mündlicher Ausdruck)'
        : scope === 'ANSWER_KEY'
        ? 'LÖSUNGEN & BEWERTUNGSBÖGEN (A1 SPRECHEN)'
        : 'KOMPLETTES PRÜFUNGSHEFT (A1 SPRECHEN)';

    const totalTasksLabel =
      scope === 'ANSWER_KEY'
        ? `${examSets.length} Sätze (Musterdialoge & Bewertung)`
        : `${examSets.length * 3} Teile (Vorstellung, Information & Bitten)`;

    const rangeLabel =
      examSets.length > 0
        ? `${examSets[0].serialNumber} bis ${examSets[examSets.length - 1].serialNumber}`
        : 'Keine Sätze';

    // 1. Cover Page
    const coverPageHtml = `
      <div class="exam-page-section" style="padding-top: 40px; text-align: center; min-height: 250mm; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <!-- Tricolor Ribbon -->
          <div style="display: flex; height: 6px; width: 100%; margin-bottom: 30px;">
            <div style="width: 33.33%; background: #000000;"></div>
            <div style="width: 33.33%; background: #DD0000;"></div>
            <div style="width: 33.34%; background: #FFCE00;"></div>
          </div>

          <div style="border: 2px solid #000; padding: 20px; background: #fafafa; margin-bottom: 25px;">
            <div style="font-size: 14pt; font-weight: 900; letter-spacing: 2px; text-transform: uppercase;">
              A1 GERMAN EXAMS &mdash; GOETHE &amp; ÖSD ZERTIFIKAT A1
            </div>
            <div style="font-size: 11pt; font-weight: bold; color: #1E3A8A; margin-top: 5px;">
              GEMEINSAMER EUROPÄISCHER REFERENZRAHMEN FÜR SPRACHEN (CEFR A1)
            </div>
          </div>

          <div style="margin: 35px 0;">
            <div style="display: inline-block; background: #000; color: #FFCE00; padding: 6px 18px; font-size: 13pt; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 15px;">
              OFFIZIELLE GESAMTAUSGABE &bull; BATCH OMNIBUS
            </div>
            <h1 style="font-size: 26pt; font-weight: 900; margin: 10px 0; text-transform: uppercase; color: #000;">
              ${scopeLabel}
            </h1>
            <p style="font-size: 14pt; font-weight: bold; color: #333; margin: 8px 0 0 0;">
              ${
                hasBatchAnswers
                  ? `Alle ${examSets.length} Prüfungssätze mit amtlichen Musterlösungen`
                  : `Alle ${examSets.length} Prüfungssätze &middot; Saubere Kandidatenausgabe (ohne Lösungen)`
              }
            </p>
          </div>

          <!-- Feature Badges Grid -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 30px auto; max-width: 600px; text-align: left; font-size: 10pt;">
            <div style="border: 1px solid #000; padding: 10px 14px; background: #fff;">
              <strong>Umfang:</strong> Alle ${examSets.length} Prüfungssätze (${rangeLabel})
            </div>
            <div style="border: 1px solid #000; padding: 10px 14px; background: #fff;">
              <strong>Aufgabenanzahl:</strong> ${totalTasksLabel}
            </div>
            <div style="border: 1px solid #000; padding: 10px 14px; background: #fff;">
              <strong>Ausgabeformat:</strong> ${
                hasBatchAnswers
                  ? 'Inklusive separater Musterdialoge &amp; Bewertung'
                  : 'Reine Prüfungsbögen für Teilnehmende (ohne Lösungen)'
              }
            </div>
            <div style="border: 1px solid #000; padding: 10px 14px; background: #fff;">
              <strong>Drucknorm:</strong> DIN A4 Portrait (210 &times; 297 mm, 20mm/25mm Ränder)
            </div>
          </div>
        </div>

        <div>
          <!-- Table of Contents Summary -->
          <div style="border-top: 2px solid #000; padding-top: 15px; margin-top: 20px; font-size: 9pt; text-align: left;">
            <div style="font-weight: bold; text-transform: uppercase; margin-bottom: 8px; font-size: 10pt;">
              Inhaltsübersicht der ${examSets.length} Prüfungssätze:
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 8.5pt;">
              ${examSets
                .map(
                  (e, idx) => `
                <div>
                  <strong>Satz ${idx + 1} (${e.serialNumber}):</strong> ${e.title.replace(/Prüfungssatz \d+: /, '')}
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div style="margin-top: 25px; border-top: 1px solid #ccc; padding-top: 8px; font-size: 8pt; color: #555; display: flex; justify-content: space-between;">
            <span>A1 German Exams &bull; Goethe-Institut &amp; ÖSD</span>
            <span>Gesamtausgabe Modul ${scope} &bull; Zertifikat A1</span>
          </div>
        </div>
      </div>
    `;

    // 2. Render each of the exam sets with page breaks
    const effectiveSettings: AppExamSettings = {
      ...settings,
      includeAnswerKeyInExport: overrideIncludeAnswers,
    };
    const setsContent = examSets
      .map((exam, index) => {
        return this.renderExamSetForBatch(exam, scope, effectiveSettings, index + 1, examSets.length);
      })
      .join('');

    const documentContent = coverPageHtml + setsContent;

    return `<!DOCTYPE html>
<html lang="de" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>A1 German Exams - Gesamtausgabe ${scope} (Alle ${examSets.length} Sätze)</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page WordSection1 {
      size: 595.3pt 841.9pt;
      margin: 56.7pt 70.85pt 56.7pt 70.85pt;
      mso-header-margin: 35.4pt;
      mso-footer-margin: 35.4pt;
      mso-paper-source: 0;
    }
    div.WordSection1 {
      page: WordSection1;
    }
    @page {
      size: A4 portrait;
      margin-top: 20mm;
      margin-bottom: 20mm;
      margin-left: 25mm;
      margin-right: 25mm;
    }
    @media print {
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .page-break-before {
        page-break-before: always !important;
        break-before: page !important;
      }
      .no-print {
        display: none !important;
      }
    }
    body {
      font-family: Arial, Helvetica, sans-serif !important;
      font-size: 11pt;
      line-height: 1.15;
      color: #000000;
      background: #fdfdfd;
      margin: 0;
      padding: 20px;
    }
    .page-break-before {
      page-break-before: always;
      break-before: page;
      margin-top: 30px;
    }
    .exam-page-section {
      background: #ffffff;
      max-width: 780px;
      margin: 0 auto 30px auto;
      padding: 0;
    }
    .candidate-header-root {
      margin-bottom: 20px;
      border: 1px solid #000000;
    }
    .candidate-header-table {
      width: 100%;
      border-collapse: collapse;
    }
    .candidate-fields-cell {
      padding: 10px 14px;
      vertical-align: top;
      border-right: 1px solid #000000;
    }
    .header-row {
      display: flex;
      gap: 16px;
    }
    .header-row.top-row {
      margin-bottom: 12px;
    }
    .field-col {
      display: flex;
      flex-direction: column;
    }
    .name-col { flex: 1.4; }
    .inst-col { flex: 1.2; }
    .dob-col { flex: 1; }
    .ptn-col { flex: 0.9; }
    .ps-col { flex: 1.3; }
    .field-title {
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
    }
    .format-placeholder {
      font-size: 7.5pt;
      color: #555555;
    }
    .underline-field {
      border-bottom: 1px solid #000000;
      height: 16px;
      margin-top: 2px;
    }
    .underline-field.short {
      width: 100%;
    }
    .ps-options {
      display: flex;
      gap: 8px;
      font-size: 8.5pt;
      margin-top: 4px;
    }
    .ps-opt {
      font-family: Arial, Helvetica, sans-serif;
    }
    .pruefungszentrum-cell {
      width: 32%;
      padding: 8px 10px;
      vertical-align: top;
      background: #fafafa;
    }
    .pz-box {
      font-size: 8.5pt;
    }
    .pz-title {
      font-size: 9pt;
      font-weight: bold;
      text-align: center;
      border-bottom: 1px solid #000000;
      padding-bottom: 3px;
      margin-bottom: 6px;
    }
    .pz-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 5px;
    }
    .pz-label {
      font-size: 8pt;
      font-weight: bold;
    }
    .pz-line {
      border-bottom: 1px solid #000000;
      flex: 1;
      margin-left: 6px;
      height: 12px;
    }
    .pz-placeholder {
      font-size: 7.5pt;
      color: #555;
    }
    .page-top-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 16px;
      font-size: 10pt;
    }
    .meta-left {
      font-weight: bold;
      letter-spacing: 0.5px;
    }
    .meta-right {
      font-weight: normal;
    }
    .exam-super-banner {
      border: 1.5px solid #000000;
      background: #f4f4f4;
      padding: 5px 12px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .exam-super-title {
      font-size: 11pt;
      font-weight: 900;
      letter-spacing: 1.5px;
      color: #000000;
      text-transform: uppercase;
    }
    .exam-super-sub {
      font-size: 8.5pt;
      font-weight: bold;
      color: #333333;
    }
    .module-title-banner {
      text-align: center;
      margin: 18px 0 14px 0;
    }
    .module-main-title {
      font-size: 24pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin: 0;
      color: #000000;
    }
    .module-main-subtitle {
      font-size: 12pt;
      font-weight: normal;
      margin: 4px 0 0 0;
      color: #000000;
    }
    .instruction-box {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 12px 14px;
      margin-bottom: 24px;
    }
    .instruction-time {
      font-weight: bold;
      font-size: 10pt;
      margin-bottom: 4px;
    }
    .instruction-text {
      font-size: 10pt;
      line-height: 1.35;
      color: #000000;
    }
    .part-block {
      margin-bottom: 28px;
    }
    .part-header {
      font-size: 14pt;
      font-weight: bold;
      text-align: left;
      margin: 0 0 6px 0;
      color: #000000;
    }
    .part-header-flex {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 8px;
    }
    .part-duration-label {
      font-style: italic;
      font-size: 10pt;
      color: #333333;
    }
    .part-instruction {
      font-size: 10pt;
      line-height: 1.3;
      margin: 0 0 12px 0;
      color: #000000;
    }
    .text-card.justified-text {
      font-size: 11pt;
      text-align: justify;
      line-height: 1.15;
      border: 1px solid #000000;
      padding: 14px;
      background: #ffffff;
      margin-bottom: 18px;
    }
    .article-container {
      margin-bottom: 18px;
    }
    .article-headline {
      font-size: 14pt;
      font-weight: bold;
      margin-bottom: 3px;
    }
    .article-source {
      font-size: 8pt;
      font-style: italic;
      color: #333333;
      margin-bottom: 8px;
    }
    .tf-questions-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10pt;
      margin-top: 10px;
    }
    .tf-questions-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px 8px;
      font-size: 9.5pt;
    }
    .tf-questions-table td {
      border: 1px solid #000000;
      padding: 7px 8px;
      vertical-align: middle;
    }
    .q-nr {
      text-align: center;
      width: 28px;
    }
    .q-choice {
      text-align: center;
      font-size: 13pt;
    }
    .mc-questions-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .mc-item {
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 10px;
    }
    .mc-prompt {
      font-size: 10.5pt;
      margin-bottom: 6px;
    }
    .mc-options-vertical {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-left: 12px;
    }
    .mc-opt-line {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 10pt;
    }
    .checkbox-box {
      font-size: 12pt;
      font-family: Arial, Helvetica, sans-serif;
    }
    .matching-two-column-grid {
      display: flex;
      gap: 20px;
    }
    .matching-situations-col {
      flex: 1.1;
    }
    .matching-ads-col {
      flex: 1.3;
    }
    .col-title {
      font-size: 11pt;
      font-weight: bold;
      border-bottom: 1px solid #000;
      padding-bottom: 3px;
      margin: 0 0 10px 0;
    }
    .situation-item {
      border: 1px solid #d0d0d0;
      padding: 8px;
      margin-bottom: 10px;
    }
    .situation-text {
      font-size: 9.5pt;
      margin: 0 0 6px 0;
    }
    .situation-answer-field {
      font-size: 9pt;
      font-weight: bold;
    }
    .ads-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ad-box {
      border: 1px solid #000000;
      padding: 8px 10px;
      background: #ffffff;
    }
    .ad-tag {
      font-weight: bold;
      font-size: 9.5pt;
      margin-bottom: 3px;
    }
    .ad-content {
      font-size: 9pt;
      line-height: 1.25;
    }
    .opinions-discussion-box {
      border: 1px solid #000000;
      padding: 10px 14px;
      margin-bottom: 14px;
      font-size: 10pt;
    }
    .discussion-topic-title {
      font-weight: bold;
      margin-bottom: 6px;
      border-bottom: 1px dashed #999;
      padding-bottom: 4px;
    }
    .opinion-matching-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10pt;
    }
    .opinion-matching-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px;
    }
    .opinion-matching-table td {
      border: 1px solid #000000;
      padding: 6px 8px;
    }
    .rules-regulation-card {
      border: 1px solid #000000;
      padding: 12px;
      margin-bottom: 16px;
      background: #fafafa;
    }
    .rules-card-title {
      font-weight: bold;
      font-size: 11pt;
      margin-bottom: 6px;
      letter-spacing: 1px;
    }
    .rules-card-body {
      font-size: 10pt;
      line-height: 1.35;
    }
    .hoeren-separator {
      border: 0;
      border-top: 1px solid #000000;
      margin: 16px 0;
    }
    .track-label {
      font-size: 9pt;
      font-weight: bold;
      color: #444444;
      margin-bottom: 4px;
    }
    .speaker-assignment-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9.5pt;
    }
    .speaker-assignment-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px 8px;
    }
    .speaker-assignment-table td {
      border: 1px solid #000000;
      padding: 7px 8px;
    }
    .transcript-reference-box {
      border: 1px solid #888888;
      background: #F0F0F0;
      padding: 10px;
      margin-top: 20px;
      font-size: 8.5pt;
    }
    .trans-head {
      font-weight: bold;
      margin-bottom: 4px;
    }
    .task-gray-box {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 15px;
      position: relative;
      margin-bottom: 15px;
    }
    .task-scenario {
      font-size: 10.5pt;
      line-height: 1.35;
      margin: 0 0 10px 0;
    }
    .task-leitpunkte ul {
      margin: 4px 0 0 18px;
      padding: 0;
      font-size: 10pt;
    }
    .word-count-tag {
      text-align: right;
      font-size: 9.5pt;
      font-weight: bold;
      margin-top: 10px;
    }
    .mock-browser-window {
      border: 1px solid #000000;
      background: #ffffff;
      margin-bottom: 10px;
    }
    .browser-address-bar {
      background: #e8e8e8;
      border-bottom: 1px solid #000000;
      padding: 5px 10px;
      font-size: 8.5pt;
      font-family: monospace;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .browser-dots {
      letter-spacing: 2px;
      font-weight: bold;
    }
    .browser-url {
      color: #333333;
    }
    .mock-forum-body {
      padding: 12px;
    }
    .forum-post-header {
      font-weight: bold;
      font-size: 10pt;
      margin-bottom: 6px;
    }
    .forum-comment-text {
      font-size: 10pt;
      line-height: 1.3;
      margin: 0;
    }
    .ruled-sheet-paper {
      border: 1px solid #000000;
      background: #ffffff;
      padding: 12px;
      margin-top: 15px;
    }
    .ruled-paper-head {
      font-size: 8.5pt;
      font-weight: bold;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    .paper-line {
      display: flex;
      align-items: center;
      height: 22px;
      border-bottom: 1px solid #cccccc;
    }
    .line-num {
      width: 22px;
      font-size: 7.5pt;
      color: #888888;
      text-align: right;
      padding-right: 6px;
    }
    .line-rule {
      flex: 1;
    }
    .theme-selection-bar {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 8px 12px;
      font-size: 10pt;
      font-weight: bold;
      margin-bottom: 16px;
    }
    .folien-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .folie-card {
      border: 1px solid #000000;
      padding: 10px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #ffffff;
    }
    .folie-left {
      font-size: 10.5pt;
    }
    .folie-right {
      font-size: 9pt;
      color: #555555;
    }
    .omr-card-root {
      border: 2px solid #000000;
      padding: 15px;
      background: #ffffff;
    }
    .omr-instruction-banner {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 6px 10px;
      font-size: 8.5pt;
      margin-bottom: 14px;
      text-align: center;
    }
    .omr-grids-dual {
      display: flex;
      gap: 20px;
    }
    .omr-col {
      flex: 1;
      border: 1px solid #000000;
    }
    .omr-col-head {
      background: #F0F0F0;
      border-bottom: 1px solid #000000;
      font-weight: bold;
      font-size: 9pt;
      padding: 5px;
      text-align: center;
    }
    .omr-sub-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
    }
    .omr-sub-table td {
      border-bottom: 1px solid #e0e0e0;
      padding: 2.5px 4px;
    }
    .page-footer-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #000000;
      padding-top: 4px;
      margin-top: 25px;
      font-size: 8pt;
    }
    .footer-left {
      font-weight: bold;
    }
    .footer-right {
      font-style: italic;
    }
    ${this.OSD_SPRECHEN_CSS}
  </style>
</head>
<body>
  <div class="WordSection1">
    ${documentContent}
  </div>
</body>
</html>`;
  }

  /**
   * Helper that renders a single exam set for the batch omnibus document
   */
  private static renderExamSetForBatch(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    setIndex: number,
    totalSets: number
  ): string {
    const isAnswerKeyOnly = scope === 'ANSWER_KEY';
    const totalSetPages = (isAnswerKeyOnly ? 0 : 1) + 3;

    let content = '';
    if (!isAnswerKeyOnly) {
      content += this.buildOsdTitelblattPageHtml(examSet, scope, setIndex, true, totalSetPages);
      content += this.buildOsdSprechenPagesHtml(
        examSet,
        setIndex,
        true,
        false,
        1,
        totalSetPages
      );
    }

    // Answers & Official Evaluation Rubrics section for this exam set
    if (isAnswerKeyOnly || settings.includeAnswerKeyInExport) {
      content += `
        <div class="exam-page-section page-break-before">
          <div class="page-top-meta">
            <span class="meta-left">LÖSUNGSSCHLÜSSEL &amp; BEWERTUNG &bull; SATZ ${setIndex} / ${totalSets}</span>
            <span class="meta-right">${examSet.serialNumber} &bull; A1 SPRECHEN</span>
          </div>
          <h2 class="part-header" style="color: #1E3A8A; font-size: 15pt; border-bottom: 2px solid #1E3A8A; padding-bottom: 4px;">
            Amtliche Musterlösungen &amp; Bewertungsschema &bull; Satz ${setIndex}: ${examSet.title}
          </h2>

          <h3 class="part-header" style="margin-top: 20px; font-size: 11pt; color: #0f172a;">Modul Sprechen &mdash; Musterdialoge, Redemittel &amp; Bewertungsschema</h3>
          ${examSet.sprechenTeile
            .map(
              (teil) => `
            <div class="osd-card">
              <div class="osd-card-header">${teil.title}</div>
              <div class="osd-card-body">
                <div class="osd-inset-box" style="background: #f0fdf4; border-color: #16a34a; margin-bottom: 0;">
                  <strong style="color: #14532d;">Musterbeispiel &amp; Redemittel:</strong><br/>
                  <span style="color: #14532d;">${teil.sampleDialogueOrSpeech.replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                  ${
                    teil.sampleDialogueOrSpeechEn
                      ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #86efac; color: #334155;">
                          <strong style="font-size: 8.5pt; text-transform: uppercase; letter-spacing: 0.03em; color: #475569;">English Translation:</strong><br/>
                          <span style="font-style: italic;">${teil.sampleDialogueOrSpeechEn.replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                        </div>`
                      : ''
                  }
                </div>
              </div>
            </div>
          `
            )
            .join('')}
          <div class="osd-card osd-q-item">
            <div class="osd-card-header">BEWERTUNG SPRECHEN &middot; NUR F&Uuml;R DIE PR&Uuml;FUNGSKOMMISSION (OFFICIAL USE ONLY):</div>
            <div class="osd-card-body">
              <table class="osd-rubric-table">
                ${SPRECHEN_RUBRIC_ROWS.map(
                  (r) => `
                  <tr>
                    <td style="width: 145px; font-weight: bold;">${r.part}:</td>
                    <td>${r.criteria}</td>
                    <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${r.total}</td>
                  </tr>
                `
                ).join('')}
              </table>
              <div class="osd-rubric-summary">
                GESAMTERGEBNIS: [&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 100 Punkte] &nbsp;&nbsp;&nbsp;
                STATUS: [&nbsp;&nbsp;] BESTANDEN (ab 60 P.) &nbsp;&nbsp; [&nbsp;&nbsp;] NICHT BESTANDEN
              </div>
            </div>
          </div>

          <div class="page-footer-meta">
            <span class="footer-left">A1 German Exams &bull; Goethe-Institut &bull; ÖSD</span>
            <span class="footer-right">Satz ${setIndex} &bull; Lösungen &amp; Bewertung &bull; <em>${SPRECHEN_TIMING.versionCode}</em></span>
          </div>
        </div>
      `;
    }

    return content;
  }

  /**
   * Generates authentic A1 German Exams (Goethe / ÖSD Zertifikat A1) layout
   */
  public static generateHtmlExport(
    examSet: ExamSet,
    scope: ExportScope,
    _settings: AppExamSettings
  ): string {
    const isAnswerKeyOnly = scope === 'ANSWER_KEY';
    const examPagesCount = (isAnswerKeyOnly ? 0 : 1) + 3;

    const renderSprechen = (pageOffset: number) =>
      this.buildOsdSprechenPagesHtml(examSet, 1, true, false, pageOffset, examPagesCount);

    // Official Solutions Sheet (Lösungsschlüssel) — exclusively rendered for ANSWER_KEY
    const renderAnswerKey = () => `
      <div class="exam-page-section">
        <div class="page-top-meta">
          <span class="meta-left">PRÜFUNGSSATZ (A1)</span>
          <span class="meta-right">OFFIZIELLER LÖSUNGSSCHLÜSSEL</span>
        </div>
        <h2 class="part-header" style="color: #000; font-size: 16pt;">Lösungsschlüssel &bull; ${examSet.serialNumber}</h2>

        <h3 class="part-header" style="margin-top: 20px; font-size: 12pt; color: #0f172a;">Modul Sprechen &mdash; Musterdialoge, Redemittel &amp; Bewertungsschema</h3>
        ${examSet.sprechenTeile
          .map(
            (teil) => `
          <div class="osd-card">
            <div class="osd-card-header">${teil.title}</div>
            <div class="osd-card-body">
              <div class="osd-inset-box" style="background: #f0fdf4; border-color: #16a34a; margin-bottom: 0;">
                <strong style="color: #14532d;">Musterbeispiel &amp; Redemittel:</strong><br/>
                <span style="color: #14532d;">${teil.sampleDialogueOrSpeech.replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                ${
                  teil.sampleDialogueOrSpeechEn
                    ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #86efac; color: #334155;">
                        <strong style="font-size: 8.5pt; text-transform: uppercase; letter-spacing: 0.03em; color: #475569;">English Translation:</strong><br/>
                        <span style="font-style: italic;">${teil.sampleDialogueOrSpeechEn.replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                      </div>`
                    : ''
                }
              </div>
            </div>
          </div>
        `
          )
          .join('')}
        <div class="osd-card">
          <div class="osd-card-header">BEWERTUNG SPRECHEN &middot; NUR F&Uuml;R DIE PR&Uuml;FUNGSKOMMISSION (OFFICIAL USE ONLY):</div>
          <div class="osd-card-body">
            <table class="osd-rubric-table">
              ${SPRECHEN_RUBRIC_ROWS.map(
                (r) => `
                <tr>
                  <td style="width: 145px; font-weight: bold;">${r.part}:</td>
                  <td>${r.criteria}</td>
                  <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${r.total}</td>
                </tr>
              `
              ).join('')}
            </table>
            <div class="osd-rubric-summary">
              GESAMTERGEBNIS: [&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 100 Punkte] &nbsp;&nbsp;&nbsp;
              STATUS: [&nbsp;&nbsp;] BESTANDEN (ab 60 P.) &nbsp;&nbsp; [&nbsp;&nbsp;] NICHT BESTANDEN
            </div>
          </div>
        </div>

        <div class="page-footer-meta">
          <span class="footer-left">A1 German Exams &bull; Goethe-Institut &bull; ÖSD</span>
          <span class="footer-right">Lösungen &bull; <em>${SPRECHEN_TIMING.versionCode}</em></span>
        </div>
      </div>
    `;

    // Combine sections according to requested scope (student papers NEVER include answers)
    let documentContent = '';
    if (isAnswerKeyOnly) {
      documentContent += renderAnswerKey();
    } else {
      documentContent += this.buildOsdTitelblattPageHtml(examSet, scope, 1, false, examPagesCount);
      documentContent += renderSprechen(1);
    }

    return `<!DOCTYPE html>
<html lang="de" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>${examSet.title} - A1 German Exams</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    /* Word Section Setup */
    @page WordSection1 {
      size: 595.3pt 841.9pt; /* A4 Portrait */
      margin: 56.7pt 70.85pt 56.7pt 70.85pt; /* Top 20mm, Left 25mm, Bottom 20mm, Right 25mm */
      mso-header-margin: 35.4pt;
      mso-footer-margin: 35.4pt;
      mso-paper-source: 0;
    }
    div.WordSection1 {
      page: WordSection1;
    }

    /* Global Visual Standards strictly adhering to specifications */
    @page {
      size: A4 portrait;
      margin-top: 20mm;
      margin-bottom: 20mm;
      margin-left: 25mm;
      margin-right: 25mm;
    }
    @media print {
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .page-break-before {
        page-break-before: always !important;
        break-before: page !important;
      }
      .no-print {
        display: none !important;
      }
    }

    body {
      font-family: Arial, Helvetica, sans-serif !important;
      font-size: 11pt;
      line-height: 1.15;
      color: #000000;
      background: #fdfdfd;
      margin: 0;
      padding: 20px;
    }

    .page-break-before {
      page-break-before: always;
      break-before: page;
      margin-top: 30px;
    }

    .exam-page-section {
      background: #ffffff;
      max-width: 780px;
      margin: 0 auto 30px auto;
      padding: 0;
    }
    /* Exam Details Header Banner */
    .exam-top-badge-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0f172a;
      color: #ffffff;
      padding: 8px 12px;
      margin-bottom: 16px;
      font-size: 9.5pt;
      border-radius: 4px;
    }
    .exam-top-badge-left {
      color: #fbbf24;
      font-weight: bold;
    }
    .exam-top-badge-right {
      color: #e2e8f0;
      font-size: 8.5pt;
    }

    /* 0. CANDIDATE DETAILS HEADER (Top of Page 1 Only) */
    .candidate-header-root {
      margin-bottom: 20px;
      border: 1px solid #000000;
    }
    .candidate-header-table {
      width: 100%;
      border-collapse: collapse;
    }
    .candidate-fields-cell {
      padding: 10px 14px;
      vertical-align: top;
      border-right: 1px solid #000000;
    }
    .header-row {
      display: flex;
      gap: 16px;
    }
    .header-row.top-row {
      margin-bottom: 12px;
    }
    .field-col {
      display: flex;
      flex-direction: column;
    }
    .name-col { flex: 1.4; }
    .inst-col { flex: 1.2; }
    .dob-col { flex: 1; }
    .ptn-col { flex: 0.9; }
    .ps-col { flex: 1.3; }

    .field-title {
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
    }
    .format-placeholder {
      font-size: 7.5pt;
      color: #555555;
    }
    .underline-field {
      border-bottom: 1px solid #000000;
      height: 16px;
      margin-top: 2px;
    }
    .underline-field.short {
      width: 100%;
    }
    .ps-options {
      display: flex;
      gap: 8px;
      font-size: 8.5pt;
      margin-top: 4px;
    }
    .ps-opt {
      font-family: Arial, Helvetica, sans-serif;
    }

    /* Right Side Box: Für das Prüfungszentrum */
    .pruefungszentrum-cell {
      width: 32%;
      padding: 8px 10px;
      vertical-align: top;
      background: #fafafa;
    }
    .pz-box {
      font-size: 8.5pt;
    }
    .pz-title {
      font-size: 9pt;
      font-weight: bold;
      text-align: center;
      border-bottom: 1px solid #000000;
      padding-bottom: 3px;
      margin-bottom: 6px;
    }
    .pz-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 5px;
    }
    .pz-label {
      font-size: 8pt;
      font-weight: bold;
    }
    .pz-line {
      border-bottom: 1px solid #000000;
      flex: 1;
      margin-left: 6px;
      height: 12px;
    }
    .pz-placeholder {
      font-size: 7.5pt;
      color: #555;
    }

    /* Top metadata bar */
    .page-top-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 16px;
      font-size: 10pt;
    }
    .meta-left {
      font-weight: bold;
      letter-spacing: 0.5px;
    }
    .meta-right {
      font-weight: normal;
    }

    /* B1 ZERTIFIKAT PRÜFUNG Banner ON TOP OF EVERY EXAM */
    .exam-super-banner {
      border: 1.5px solid #000000;
      background: #f4f4f4;
      padding: 5px 12px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .exam-super-title {
      font-size: 11pt;
      font-weight: 900;
      letter-spacing: 1.5px;
      color: #000000;
      text-transform: uppercase;
    }
    .exam-super-sub {
      font-size: 8.5pt;
      font-weight: bold;
      color: #333333;
    }

    /* Module Main Titles */
    .module-title-banner {
      text-align: center;
      margin: 18px 0 14px 0;
    }
    .module-main-title {
      font-size: 24pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin: 0;
      color: #000000;
    }
    .module-main-subtitle {
      font-size: 12pt;
      font-weight: normal;
      margin: 4px 0 0 0;
      color: #000000;
    }

    /* Instruction Box: Gray #F0F0F0, 1px border */
    .instruction-box {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 12px 14px;
      margin-bottom: 24px;
    }
    .instruction-time {
      font-weight: bold;
      font-size: 10pt;
      margin-bottom: 4px;
    }
    .instruction-text {
      font-size: 10pt;
      line-height: 1.35;
      color: #000000;
    }

    /* Part Headers */
    .part-block {
      margin-bottom: 28px;
    }
    .part-header {
      font-size: 14pt;
      font-weight: bold;
      text-align: left;
      margin: 0 0 6px 0;
      color: #000000;
    }
    .part-header-flex {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 8px;
    }
    .part-duration-label {
      font-style: italic;
      font-size: 10pt;
      color: #333333;
    }
    .part-instruction {
      font-size: 10pt;
      line-height: 1.3;
      margin: 0 0 12px 0;
      color: #000000;
    }

    /* Body text: 11pt, Justified, 1.15 line-height */
    .text-card.justified-text {
      font-size: 11pt;
      text-align: justify;
      line-height: 1.15;
      border: 1px solid #000000;
      padding: 14px;
      background: #ffffff;
      margin-bottom: 18px;
    }

    /* Article container in Teil 2 */
    .article-container {
      margin-bottom: 18px;
    }
    .article-headline {
      font-size: 14pt;
      font-weight: bold;
      margin-bottom: 3px;
    }
    .article-source {
      font-size: 8pt;
      font-style: italic;
      color: #333333;
      margin-bottom: 8px;
    }

    /* Tables: True/False & MC */
    .tf-questions-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10pt;
      margin-top: 10px;
    }
    .tf-questions-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px 8px;
      font-size: 9.5pt;
    }
    .tf-questions-table td {
      border: 1px solid #000000;
      padding: 7px 8px;
      vertical-align: middle;
    }
    .q-nr {
      text-align: center;
      width: 28px;
    }
    .q-choice {
      text-align: center;
      font-size: 13pt;
    }

    /* MC vertical options */
    .mc-questions-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .mc-item {
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 10px;
    }
    .mc-prompt {
      font-size: 10.5pt;
      margin-bottom: 6px;
    }
    .mc-options-vertical {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-left: 12px;
    }
    .mc-opt-line {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 10pt;
    }
    .checkbox-box {
      font-size: 12pt;
      font-family: Arial, Helvetica, sans-serif;
    }

    /* Matching 2-column layout (Teil 3) */
    .matching-two-column-grid {
      display: flex;
      gap: 20px;
    }
    .matching-situations-col {
      flex: 1.1;
    }
    .matching-ads-col {
      flex: 1.3;
    }
    .col-title {
      font-size: 11pt;
      font-weight: bold;
      border-bottom: 1px solid #000;
      padding-bottom: 3px;
      margin: 0 0 10px 0;
    }
    .situation-item {
      border: 1px solid #d0d0d0;
      padding: 8px;
      margin-bottom: 10px;
    }
    .situation-text {
      font-size: 9.5pt;
      margin: 0 0 6px 0;
    }
    .situation-answer-field {
      font-size: 9pt;
      font-weight: bold;
    }
    .ads-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ad-box {
      border: 1px solid #000000;
      padding: 8px 10px;
      background: #ffffff;
    }
    .ad-tag {
      font-weight: bold;
      font-size: 9.5pt;
      margin-bottom: 3px;
    }
    .ad-content {
      font-size: 9pt;
      line-height: 1.25;
    }

    /* Opinions Discussion (Teil 4) */
    .opinions-discussion-box {
      border: 1px solid #000000;
      padding: 10px 14px;
      margin-bottom: 14px;
      font-size: 10pt;
    }
    .discussion-topic-title {
      font-weight: bold;
      margin-bottom: 6px;
      border-bottom: 1px dashed #999;
      padding-bottom: 4px;
    }
    .opinion-matching-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10pt;
    }
    .opinion-matching-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px;
    }
    .opinion-matching-table td {
      border: 1px solid #000000;
      padding: 6px 8px;
    }

    /* Hausordnung (Teil 5) */
    .rules-regulation-card {
      border: 1px solid #000000;
      padding: 12px;
      margin-bottom: 16px;
      background: #fafafa;
    }
    .rules-card-title {
      font-weight: bold;
      font-size: 11pt;
      margin-bottom: 6px;
      letter-spacing: 1px;
    }
    .rules-card-body {
      font-size: 10pt;
      line-height: 1.35;
    }

    /* Hören separators and tables */
    .hoeren-separator {
      border: 0;
      border-top: 1px solid #000000;
      margin: 16px 0;
    }
    .track-label {
      font-size: 9pt;
      font-weight: bold;
      color: #444444;
      margin-bottom: 4px;
    }
    .speaker-assignment-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9.5pt;
    }
    .speaker-assignment-table th {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 6px 8px;
    }
    .speaker-assignment-table td {
      border: 1px solid #000000;
      padding: 7px 8px;
    }
    .transcript-reference-box {
      border: 1px solid #888888;
      background: #F0F0F0;
      padding: 10px;
      margin-top: 20px;
      font-size: 8.5pt;
    }
    .trans-head {
      font-weight: bold;
      margin-bottom: 4px;
    }

    /* Schreiben Tasks */
    .task-gray-box {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 15px;
      position: relative;
      margin-bottom: 15px;
    }
    .task-scenario {
      font-size: 10.5pt;
      line-height: 1.35;
      margin: 0 0 10px 0;
    }
    .task-leitpunkte ul {
      margin: 4px 0 0 18px;
      padding: 0;
      font-size: 10pt;
    }
    .word-count-tag {
      text-align: right;
      font-size: 9.5pt;
      font-weight: bold;
      margin-top: 10px;
    }

    /* Mock Website (Aufgabe 2) */
    .mock-browser-window {
      border: 1px solid #000000;
      background: #ffffff;
      margin-bottom: 10px;
    }
    .browser-address-bar {
      background: #e8e8e8;
      border-bottom: 1px solid #000000;
      padding: 5px 10px;
      font-size: 8.5pt;
      font-family: monospace;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .browser-dots {
      letter-spacing: 2px;
      font-weight: bold;
    }
    .browser-url {
      color: #333333;
    }
    .mock-forum-body {
      padding: 12px;
    }
    .forum-post-header {
      font-weight: bold;
      font-size: 10pt;
      margin-bottom: 6px;
    }
    .forum-comment-text {
      font-size: 10pt;
      line-height: 1.3;
      margin: 0;
    }

    /* Ruled Writing Paper Simulation */
    .ruled-sheet-paper {
      border: 1px solid #000000;
      background: #ffffff;
      padding: 12px;
      margin-top: 15px;
    }
    .ruled-paper-head {
      font-size: 8.5pt;
      font-weight: bold;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    .paper-line {
      display: flex;
      align-items: center;
      height: 22px;
      border-bottom: 1px solid #cccccc;
    }
    .line-num {
      width: 22px;
      font-size: 7.5pt;
      color: #888888;
      text-align: right;
      padding-right: 6px;
    }
    .line-rule {
      flex: 1;
    }

    /* Sprechen Folien */
    .theme-selection-bar {
      border: 1px solid #000000;
      background: #F0F0F0;
      padding: 8px 12px;
      font-size: 10pt;
      font-weight: bold;
      margin-bottom: 16px;
    }
    .folien-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .folie-card {
      border: 1px solid #000000;
      padding: 10px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #ffffff;
    }
    .folie-left {
      font-size: 10.5pt;
    }
    .folie-right {
      font-size: 9pt;
      color: #555555;
    }

    /* OMR Sheet root */
    .omr-card-root {
      border: 2px solid #000000;
      padding: 15px;
      background: #ffffff;
    }
    .omr-instruction-banner {
      background: #F0F0F0;
      border: 1px solid #000000;
      padding: 6px 10px;
      font-size: 8.5pt;
      margin-bottom: 14px;
      text-align: center;
    }
    .omr-grids-dual {
      display: flex;
      gap: 20px;
    }
    .omr-col {
      flex: 1;
      border: 1px solid #000000;
    }
    .omr-col-head {
      background: #F0F0F0;
      border-bottom: 1px solid #000000;
      font-weight: bold;
      font-size: 9pt;
      padding: 5px;
      text-align: center;
    }
    .omr-sub-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
    }
    .omr-sub-table td {
      border-bottom: 1px solid #e0e0e0;
      padding: 2.5px 4px;
    }

    /* Page Footer */
    .page-footer-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #000000;
      padding-top: 4px;
      margin-top: 25px;
      font-size: 8pt;
    }
    .footer-left {
      font-weight: bold;
    }
    .footer-right {
      font-style: italic;
    }
    ${this.OSD_SPRECHEN_CSS}
  </style>
</head>
<body>
  <div class="WordSection1">
    ${documentContent}
  </div>
</body>
</html>`;
  }
}
