import JSZip from 'jszip';
import { getSprechenSpec } from '../data/sprechenSpec';
import { PdfGenerator } from './pdfGenerator';
import { ensureExamImagesReady, getExportImageSrc, OSD_ASSET_PATHS } from './osdImageCache';
import {
  AppExamSettings,
  CandidateDetails,
  DownloadResult,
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

export class ExamExportManager {
  private static yieldToUi(ms = 16): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private static escapeHtml(value?: string): string {
    if (!value) return '';
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  private static formatSituationHtml(text?: string): string {
    const trimmed = (text || '').trim();
    if (/^Situation:/i.test(trimmed)) {
      const rest = trimmed.replace(/^Situation:\s*/i, '');
      return `<strong style="color: #0f172a;">Situation:</strong> ${this.escapeHtml(rest)}`;
    }
    return this.escapeHtml(trimmed);
  }

  private static getBatchLevelTag(examSets: ExamSet[]): string {
    const hasA2 = examSets.some((e) => isA2ExamSet(e));
    const hasA1 = examSets.some((e) => !isA2ExamSet(e));
    if (hasA1 && hasA2) return 'A1_A2';
    return hasA2 ? 'A2' : 'A1';
  }

  private static formatStyledDialogueHtml(text?: string): string {
    if (!text) return '';
    return text
      .split('\n')
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '<div style="height: 6px;"></div>';
        const speakerMatch = trimmed.match(/^(Examiner|Student|A|B):\s*(.*)$/i);
        if (speakerMatch) {
          const speaker = `${speakerMatch[1]}:`;
          const rest = speakerMatch[2];
          const color = /^(Student|B):$/i.test(speaker) ? '#1e40af' : '#b91c1c';
          return `<div style="margin-bottom: 3px;"><strong style="color: ${color};">${this.escapeHtml(speaker)}</strong> ${this.escapeHtml(rest)}</div>`;
        }
        if (/^[1-4]\.\s+/.test(trimmed)) {
          const m = trimmed.match(/^([1-4]\.\s+[^?]+\?)\s*(.*)$/);
          if (m) {
            return `<div style="margin-top: 6px;"><div style="font-weight: bold; color: #b91c1c;">${this.escapeHtml(m[1])}</div>${m[2] ? `<div>${this.escapeHtml(m[2])}</div>` : ''}</div>`;
          }
        }
        if (/^(Bild|Picture)\s+\d+/i.test(trimmed)) {
          return `<div style="margin-top: 10px; margin-bottom: 4px; border-bottom: 1px solid #cbd5e1; padding-bottom: 2px; font-weight: bold; text-transform: uppercase; color: #0f172a;">${this.escapeHtml(trimmed)}</div>`;
        }
        return `<div style="margin-bottom: 2px;">${this.escapeHtml(trimmed)}</div>`;
      })
      .join('');
  }

  private static renderSprechenSolutionCardsHtml(examSet: ExamSet, cardClass = 'osd-card'): string {
    const isA2 = isA2ExamSet(examSet);
    const spec = getSprechenSpec(isA2);
    return examSet.sprechenTeile
      .map((teil) => {
        const isMultiImageTask = Boolean(teil.images && teil.images.length > 1);
        const isTopicBubbleTask =
          !isMultiImageTask &&
          (teil.teilNumber === 1 || /^\s*•\s+/.test(teil.sampleDialogueOrSpeech));
        const deBlocks =
          isMultiImageTask && teil.images
            ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeech, teil.images)
            : [];
        const enBlocks =
          isMultiImageTask && teil.images && teil.sampleDialogueOrSpeechEn
            ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeechEn, teil.images)
            : [];

        let singleBodyInnerHtml = '';
        if (!isMultiImageTask) {
          if (isTopicBubbleTask) {
            const pairedTopics = pairTopicAnswers(
              teil.sampleDialogueOrSpeech,
              teil.sampleDialogueOrSpeechEn
            );
            singleBodyInnerHtml = pairedTopics
              .map(
                (topic, idx) => `
                  <div style="padding-bottom: ${
                    idx < pairedTopics.length - 1 ? '8px' : '0'
                  }; margin-bottom: ${
                    idx < pairedTopics.length - 1 ? '8px' : '0'
                  }; border-bottom: ${
                    idx < pairedTopics.length - 1 ? '1px solid #e2e8f0' : 'none'
                  };">
                    <div style="margin-bottom: 3px;">
                      <strong style="display: inline-block; border: 1px solid #94a3b8; border-radius: 12px; background: #ffffff; padding: 1px 8px; font-size: 8.5pt; color: #0f172a;">${this.escapeHtml(
                        topic.topicDe.replace(/^•\s+/, '')
                      )}</strong>
                      ${
                        topic.topicEn
                          ? `<span style="margin-left: 6px; font-size: 8pt; font-style: italic; color: #64748b;">(${this.escapeHtml(
                              topic.topicEn.replace(/^•\s+/, '')
                            )})</span>`
                          : ''
                      }
                    </div>
                    <div style="color: #1e293b; font-size: 9pt; line-height: 1.4;">${this.escapeHtml(
                      topic.answerDe
                    )}</div>
                    ${
                      topic.answerEn
                        ? `<div style="margin-top: 3px; padding-left: 8px; border-left: 2px solid #cbd5e1; color: #475569; font-style: italic; font-size: 8.3pt; line-height: 1.38;">${this.escapeHtml(
                            topic.answerEn
                          )}</div>`
                        : ''
                    }
                  </div>
                `
              )
              .join('');
          } else {
            const pairedTurns = pairDialogueLines(
              teil.sampleDialogueOrSpeech,
              teil.sampleDialogueOrSpeechEn
            );
            singleBodyInnerHtml = pairedTurns
              .map(
                (turn) => `
                  <div style="margin-bottom: 6px;">
                    <div style="color: #1e293b;">${this.formatStyledDialogueHtml(turn.deLine)}</div>
                    ${
                      turn.enLine
                        ? `<div style="margin-top: 2px; padding-left: 8px; border-left: 2px solid #cbd5e1; color: #475569; font-style: italic; font-size: 8.3pt; line-height: 1.35;">${this.escapeHtml(
                            turn.enLine
                          )}</div>`
                        : ''
                    }
                  </div>
                `
              )
              .join('');
          }
        }

        const bodyHtml =
          isMultiImageTask && teil.images
            ? teil.images
                .map((pic, pIdx) => {
                  const picNum = pic.number || pIdx + 1;
                  const blockDe = deBlocks[pIdx] || '';
                  const blockEn = enBlocks[pIdx] || '';
                  const pairedBlock = pairPictureQuestionAnswers(blockDe, blockEn);
                  const itemsHtml = pairedBlock.items
                    .map((item) => {
                      const enText = item.questionEn
                        ? `${item.questionEn} ${item.answerEn || ''}`.trim()
                        : item.answerEn || item.rawEn || '';
                      const deHtml = item.questionDe
                        ? `<div style="font-weight: bold; color: #b91c1c; font-size: 8.8pt;">${this.escapeHtml(
                            item.questionDe
                          )}</div>${
                            item.answerDe
                              ? `<div style="color: #1e293b; font-size: 8.8pt;">${this.escapeHtml(
                                  item.answerDe
                                )}</div>`
                              : ''
                          }`
                        : `<div style="color: #1e293b;">${this.formatStyledDialogueHtml(
                            item.rawDe
                          )}</div>`;
                      return `
                        <div style="margin-top: 6px;">
                          ${deHtml}
                          ${
                            enText
                              ? `<div style="margin-top: 2px; padding-left: 8px; border-left: 2px solid #cbd5e1; color: #475569; font-style: italic; font-size: 8pt; line-height: 1.35;">${this.escapeHtml(
                                  enText
                                )}</div>`
                              : ''
                          }
                        </div>
                      `;
                    })
                    .join('');

                  return `
                    <div style="border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px; background: #f8fafc; margin-bottom: ${
                      pIdx < teil.images!.length - 1 ? '10px' : '0'
                    };">
                      <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                          <td style="width: 210px; vertical-align: top; padding-right: 12px;">
                            <div style="display: inline-block; width: 20px; height: 20px; line-height: 20px; text-align: center; background: #525252; color: #ffffff; font-size: 9pt; font-weight: bold;">${picNum}</div>
                            <div style="width: 198px; height: 148px; border: 1px solid #94a3b8; border-radius: 8px; overflow: hidden; background: #ffffff;">
                              <img src="${getExportImageSrc(pic.imageUrl)}" alt="${this.escapeHtml(
                    pic.label || `Bild ${picNum}`
                  )}" style="width: 100%; height: 100%; object-fit: contain; display: block;" />
                            </div>
                          </td>
                          <td style="vertical-align: top;">
                            ${
                              pairedBlock.headingDe
                                ? `<div style="border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 4px;">
                                    <div style="font-weight: bold; text-transform: uppercase; color: #0f172a; font-size: 8.8pt;">${this.escapeHtml(
                                      pairedBlock.headingDe
                                    )}</div>
                                    ${
                                      pairedBlock.headingEn
                                        ? `<div style="font-size: 8pt; font-style: italic; color: #64748b;">${this.escapeHtml(
                                            pairedBlock.headingEn
                                          )}</div>`
                                        : ''
                                    }
                                  </div>`
                                : `<div style="font-size: 8pt; font-weight: bold; text-transform: uppercase; color: #475569; margin-bottom: 4px;">Bild ${picNum} &middot; Musterbeispiel &amp; Redemittel:</div>`
                            }
                            ${itemsHtml}
                          </td>
                        </tr>
                      </table>
                    </div>
                  `;
                })
                .join('')
            : `
              ${
                teil.images && teil.images.length > 0
                  ? `<div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
                      ${teil.images
                        .map(
                          (img) => `
                        <div style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 4px; background: #ffffff; flex: 1; min-width: 140px; text-align: center;">
                          <img src="${getExportImageSrc(img.imageUrl)}" alt="${this.escapeHtml(
                            img.label
                          )}" style="max-height: ${
                            isA2 && teil.teilNumber === 2 ? '290px' : '110px'
                          }; max-width: 100%; width: auto; height: auto; display: block; margin: 0 auto;" />
                        </div>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
              <div class="osd-inset-box" style="background: #f8fafc; border-color: #cbd5e1; margin-bottom: 0;">
                <div style="font-size: 8.5pt; font-weight: bold; text-transform: uppercase; color: #475569; margin-bottom: 6px;">Musterbeispiel &amp; Redemittel (DE / EN):</div>
                ${singleBodyInnerHtml}
              </div>
            `;

        const phrasesHtml =
          teil.usefulPhrases && teil.usefulPhrases.length > 0
            ? `
              <div style="margin-top: 10px; border-top: 1px solid #e2e8f0; padding-top: 8px;">
                <div style="font-size: 8pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; margin-bottom: 5px;">
                  N&uuml;tzliche Redemittel / Useful Phrases (DE / EN):
                </div>
                ${teil.usefulPhrases
                  .map((phrase, pIdx) => {
                    const phraseEn = teil.usefulPhrasesEn?.[pIdx];
                    return `
                      <div style="border: 1px solid #cbd5e1; border-radius: 6px; background: #f8fafc; padding: 5px 8px; margin-bottom: 5px;">
                        <div style="font-size: 8.5pt; font-weight: bold; color: #0f172a; line-height: 1.35;">${this.escapeHtml(
                          phrase
                        )}</div>
                        ${
                          phraseEn
                            ? `<div style="margin-top: 2px; padding-left: 8px; border-left: 2px solid #cbd5e1; font-size: 7.8pt; font-style: italic; color: #475569; line-height: 1.32;">${this.escapeHtml(
                                phraseEn
                              )}</div>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
            : '';

        return `
          <div class="${cardClass}">
            <table class="osd-dotted-banner" style="margin-bottom: 0;">
              <tr>
                <td style="text-align: left;">${this.escapeHtml(teil.title)}</td>
                <td style="text-align: right; font-weight: normal; color: #475569; font-size: 8.5pt;">Musterl&ouml;sung &middot; max. ${spec.perTaskMaxPoints} Punkte</td>
              </tr>
            </table>
            <div class="osd-card-body">
              ${bodyHtml}
              ${phrasesHtml}
            </div>
          </div>
        `;
      })
      .join('');
  }

  private static renderSprechenTipsHtml(cardClass = 'osd-card', isA2: boolean = false): string {
    const tips = getSprechenSpec(isA2).answerKeyTipsEn;
    return `
      <div class="${cardClass}" style="border-color: #f59e0b;">
        <table class="osd-dotted-banner" style="margin-bottom: 0; background: #fffbeb;">
          <tr>
            <td style="text-align: left; color: #0f172a;">${this.escapeHtml(
              tips.title.toUpperCase()
            )}</td>
          </tr>
        </table>
        <div class="osd-card-body">
          <div style="font-size: 8.3pt; font-style: italic; color: #475569; margin-bottom: 8px;">
            ${this.escapeHtml(tips.subtitle)}
          </div>
          ${tips.groups
            .map(
              (group, gIdx) => `
              <div style="margin-top: ${gIdx > 0 ? '10px' : '0'}; padding-top: ${
                gIdx > 0 ? '8px' : '0'
              }; border-top: ${gIdx > 0 ? '1px solid #e2e8f0' : 'none'};">
                <div style="font-weight: bold; color: #1e3a8a; font-size: 9pt; margin-bottom: 4px;">
                  ${this.escapeHtml(group.heading)}
                </div>
                <ul style="margin: 0; padding-left: 16px; color: #334155; font-size: 8.3pt; line-height: 1.42;">
                  ${group.items
                    .map(
                      (item) => `
                    <li style="margin-bottom: 3px;">
                      <strong style="color: #0f172a;">${this.escapeHtml(item.label)}:</strong>
                      ${this.escapeHtml(item.detail)}
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private static readonly OSD_SPRECHEN_CSS = `
    .osd-page {
      position: relative;
      box-sizing: border-box;
      background: #ffffff;
      width: 210mm;
      max-width: 100%;
      min-height: 297mm;
      margin: 0 auto 24px auto;
      padding: 12mm 14mm 14mm 14mm;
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
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      background: #ffffff;
      margin-bottom: 14px;
      overflow: hidden;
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
    .osd-dotted-banner {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #334155;
      background: #f1f5f9;
      margin-bottom: 10px;
    }
    .osd-dotted-banner td {
      padding: 6px 10px;
      font-size: 10pt;
      font-weight: bold;
      color: #0f172a;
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
    totalPagesLabel?: number,
    candidateDetails?: CandidateDetails
  ): string {
    const isA2 = isA2ExamSet(examSet);
    const spec = getSprechenSpec(isA2);
    const isOsd = scope === 'OSD_SPRECHEN' || scope === 'OSD_A2_SPRECHEN';
    const scopeShort = isOsd ? 'ÖSD Sprechen' : 'Modul Sprechen';
    const scopeModuleLabel = isOsd
      ? `&Ouml;SD ZERTIFIKAT ${spec.level} &mdash; MODUL SPRECHEN`
      : 'MODUL SPRECHEN (M&Uuml;NDLICHER AUSDRUCK)';
    const formCode = spec.timing.osdCode;
    const versionCode = spec.timing.versionCode;
    const timingVal = isA2
      ? 'ca. 10 Min. (+ 10 Min. Vorbereitung)'
      : `insgesamt ca. ${spec.timing.examMinutes} Minuten (Aufgabe 1&ndash;3)`;
    const pointsVal = `${spec.timing.totalPoints} Punkte (ab ${spec.timing.passingPoints} P. bestanden)`;

    const conciseRules = isA2
      ? [
          '<strong>Pr&uuml;fungsformat &Ouml;SD A2:</strong> Aufgabe 1 (Sich vorstellen &mdash; 5 aus 6 Themenblasen &amp; Nachfragen), Aufgabe 2 (Gemeinsam eine Aufgabe l&ouml;sen &mdash; 10 Min. Vorbereitungszeit).',
          '<strong>Vortragsweise:</strong> Sprechen Sie zusammenh&auml;ngend in ganzen A2-S&auml;tzen, begr&uuml;nden Sie Ideen (&bdquo;weil&ldquo;, &bdquo;dass&ldquo;, &bdquo;wenn&ldquo;) und reagieren Sie auf Ihre Partnerin / Ihren Partner.',
          '<strong>Reglement:</strong> W&ouml;rterb&uuml;cher, Mobiltelefone, Smartwatches und sonstige Hilfsmittel sind nicht gestattet.',
        ]
      : [
          '<strong>Pr&uuml;fungsformat &Ouml;SD A1:</strong> Aufgabe 1 (Sich vorstellen &mdash; 4 Themen aus 6 w&auml;hlen), Aufgabe 2 (Situationen beschreiben &mdash; 1 aus 3 Bildern), Aufgabe 3 (Miteinander sprechen &mdash; Alltagssituation).',
          '<strong>Vortragsweise:</strong> Sprechen Sie freundlich, deutlich und in vollst&auml;ndigen, einfachen A1-S&auml;tzen mit Ihrer Gespr&auml;chspartnerin / Ihrem Gespr&auml;chspartner.',
          '<strong>Reglement:</strong> W&ouml;rterb&uuml;cher, Mobiltelefone, Smartwatches und sonstige Hilfsmittel sind nicht gestattet.',
        ];

    const overviewRows = spec.overviewRows.map((r) => ({
      part: r.part,
      format: r.taskFormat,
      detail: r.focus,
      duration: r.duration,
      points: r.maxPoints,
    }));

    const charBoxes = (count: number, fillText: string = '') => {
      const clean = fillText.replace(/[^0-9A-Za-z]/g, '');
      return Array.from({ length: count }, (_, idx) => {
        const ch = clean[idx] ? this.escapeHtml(clean[idx]) : '&nbsp;';
        return `<span class="osd-char-box" style="text-align:center;line-height:20px;font-weight:bold;font-size:9pt;color:#0f172a;">${ch}</span>`;
      }).join('');
    };
    const dateBoxes = (birthDate: string = '') => {
      const clean = birthDate.replace(/[^0-9]/g, '');
      return `${charBoxes(2, clean.slice(0, 2))}<span class="osd-char-dot">.</span>${charBoxes(2, clean.slice(2, 4))}<span class="osd-char-dot">.</span>${charBoxes(4, clean.slice(4, 8))}`;
    };

    const candLastName = this.escapeHtml(candidateDetails?.lastName);
    const candFirstName = this.escapeHtml(candidateDetails?.firstName);
    const candCenterDate = this.escapeHtml(
      [candidateDetails?.examCenter, candidateDetails?.examDate].filter(Boolean).join(' · ')
    );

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
              <div class="osd-center-bar">&Ouml;SD Zertifikat ${spec.level} &middot; ${scopeShort}</div>
            </td>
            <td style="width: 24%;">
              <div class="osd-gi-brand">&Ouml;SD ZERTIFIKAT ${spec.level}</div>
              <div class="osd-gi-cert">ZERTIFIZIERT &middot; CEFR ${spec.level}</div>
            </td>
          </tr>
        </table>
        <div class="osd-breadcrumb">TITELBLATT &amp; PR&Uuml;FUNGS&Uuml;BERSICHT &middot; SATZ ${setIndex} &middot; ${this.escapeHtml(examSet.serialNumber)}</div>

        <!-- Compact Header Banner with A1/A2 Badge -->
        <div class="osd-hero-banner" style="padding: 12px 16px; margin-bottom: 10px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <div class="osd-hero-title" style="font-size: 14.5pt; margin-bottom: 3px;">&Ouml;SD ZERTIFIKAT ${spec.level} &middot; SPRECHEN</div>
                <div class="osd-hero-meta" style="font-size: 8.8pt;">${scopeModuleLabel} &middot; ${this.escapeHtml(examSet.serialNumber)} &middot; Thema: ${this.escapeHtml(examSet.theme)}</div>
              </td>
              <td style="width: 62px; text-align: right; vertical-align: middle;">
                <div style="display: inline-block; border: 2px solid #f59e0b; padding: 5px 12px; font-size: 13pt; font-weight: 900; color: #ffffff;">${spec.level}</div>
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
                  <div class="osd-cand-line" style="height: 16px; font-size: 9.5pt; font-weight: bold; color: #0f172a;">${candLastName || '&nbsp;'}</div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Vorname(n):</span>
                  <div class="osd-cand-line" style="height: 16px; font-size: 9.5pt; font-weight: bold; color: #0f172a;">${candFirstName || '&nbsp;'}</div>
                </td>
              </tr>
              <tr>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 5px;">Teilnehmernummer (ID):</span>
                  <div>${charBoxes(8, candidateDetails?.candidateId || '')}</div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 5px;">Geburtsdatum (TT.MM.JJJJ):</span>
                  <div>${dateBoxes(candidateDetails?.birthDate || '')}</div>
                </td>
              </tr>
              <tr>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Pr&uuml;fungszentrum / Pr&uuml;fungsdatum:</span>
                  <div class="osd-cand-line" style="height: 16px; font-size: 9pt; font-weight: bold; color: #0f172a;">${candCenterDate || '&nbsp;'}</div>
                </td>
                <td style="padding: 5px 8px 6px 8px;">
                  <span class="osd-cand-label" style="margin-bottom: 6px;">Unterschrift Teilnehmer/-in:</span>
                  <div class="osd-cand-line" style="height: 16px;">&nbsp;</div>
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
              <div class="osd-timing-val" style="font-size: 8.6pt;">${timingVal}</div>
            </td>
            <td style="padding: 6px 10px;">
              <div class="osd-timing-kicker">Bewertung &amp; Ziel</div>
              <div class="osd-timing-val" style="font-size: 8.6pt;">${pointsVal}</div>
            </td>
            <td style="padding: 6px 10px;">
              <div class="osd-timing-kicker">Hilfsmittel</div>
              <div class="osd-timing-val" style="font-size: 8.6pt;">Keine Hilfsmittel erlaubt</div>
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
            ${isOsd ? `&Uuml;BERSICHT &Ouml;SD SPRECHEN EXAMS (${spec.level}):` : `&Uuml;BERSICHT DER SPRECHTEILE (${spec.level}):`}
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
            <td style="width: 34%; text-align: left;">${versionCode} &middot; ${this.escapeHtml(examSet.serialNumber)}</td>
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
    totalPagesCount?: number,
    _candidateDetails?: CandidateDetails
  ): string {
    const isA2 = isA2ExamSet(examSet);
    const spec = getSprechenSpec(isA2);
    const resolvedTotalPages = totalPagesCount ?? examSet.sprechenTeile.length;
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
            <span class="osd-form-code">${spec.timing.osdCode}</span>
          </td>
          <td style="width: 52%;">
            <div class="osd-center-bar">&Ouml;SD Zertifikat ${spec.level} &middot; &Ouml;SD Sprechen</div>
          </td>
          <td style="width: 24%;">
            <div class="osd-gi-brand">&Ouml;SD ZERTIFIKAT ${spec.level}</div>
            <div class="osd-gi-cert">ZERTIFIZIERT &middot; CEFR ${spec.level}</div>
          </td>
        </tr>
      </table>
      <div class="osd-breadcrumb">${breadcrumb}</div>
    `;

    const renderCandidateStrip = () => `
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 14px;">
        <tr>
          <td colspan="2" style="vertical-align: middle;">
            <div style="width: 260px; border: 1px solid #94a3b8; border-radius: 5px; background: #e2e8f0; padding: 3px 10px; height: 26px;">
              <div style="display: inline-block; background: #ffffff; border: 1px solid #64748b; border-radius: 999px; padding: 2px 8px; margin-top: -4px;">
                <img src="${getExportImageSrc(OSD_ASSET_PATHS.sprechenIcon)}" alt="Sprechen" style="height: 22px; width: auto; display: block;" />
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding-top: 6px; font-size: 14pt; font-weight: 900; color: #0f172a;">
            Sprechen
          </td>
          <td style="padding-top: 6px; text-align: right; font-size: 9pt; font-weight: bold; color: #1e293b;">
            insgesamt ca. 10 Minuten, max. ${spec.timing.totalPoints === 20 ? '20' : '25'} Punkte
          </td>
        </tr>
      </table>
    `;

    const renderDottedBanner = (title: string, rightLabel?: string) => `
      <table class="osd-dotted-banner">
        <tr>
          <td style="text-align: left;">${this.escapeHtml(title)}</td>
          ${
            rightLabel
              ? `<td style="text-align: right; font-weight: normal; color: #475569; font-size: 8.8pt;">${this.escapeHtml(rightLabel)}</td>`
              : ''
          }
        </tr>
      </table>
    `;

    const renderFooter = (centerNote: string, pageLabel: string) => `
      <table class="osd-footer-table">
        <tr>
          <td style="width: 34%; text-align: left;">${spec.timing.versionCode} &middot; ${this.escapeHtml(examSet.serialNumber)}</td>
          <td style="width: 36%; text-align: center; font-style: italic;">${centerNote}</td>
          <td style="width: 30%; text-align: right; font-weight: bold; color: #334155;">${pageLabel}</td>
        </tr>
      </table>
    `;

    const teil1ImgUrl = teil1?.images?.[0]?.imageUrl || OSD_ASSET_PATHS.aufgabe1Bubbles;
    const teil2Pics =
      teil2?.images && teil2.images.length > 0
        ? teil2.images
        : [
            { id: 'b1', number: 1, label: 'Bild 1', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild1 },
            { id: 'b2', number: 2, label: 'Bild 2', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild2 },
            { id: 'b3', number: 3, label: 'Bild 3', imageUrl: OSD_ASSET_PATHS.aufgabe2Bild3 },
          ];
    const teil3ImgUrl = teil3?.images?.[0]?.imageUrl || OSD_ASSET_PATHS.aufgabe3Rollenspiel;

    const renderCornerTabPic = (pic: { id: string; number?: number; imageUrl: string }, idx: number) => `
      <div style="text-align: left; width: 268px;">
        <div style="display: inline-block; width: 22px; height: 22px; line-height: 22px; text-align: center; background: #525252; color: #ffffff; font-size: 9.5pt; font-weight: bold;">${pic.number || idx + 1}</div>
        <div style="width: 268px; height: 201px; border: 1px solid #94a3b8; border-radius: 10px; overflow: hidden; background: #ffffff; box-shadow: 0 2px 6px rgba(15,23,42,0.08);">
          <img src="${getExportImageSrc(pic.imageUrl)}" alt="Bild ${pic.number || idx + 1}" style="width: 100%; height: 100%; object-fit: contain; display: block;" />
        </div>
      </div>
    `;

    return `
      <!-- SPRECHEN AUFGABE 1 -->
      ${
        teil1
          ? `
        <div class="osd-page ${startWithBreak ? 'page-break-before' : ''}">
          ${renderMasthead(`${this.escapeHtml(teil1.title).toUpperCase()} &middot; ${this.escapeHtml(examSet.serialNumber)}`)}
          ${renderCandidateStrip()}
          ${renderDottedBanner(teil1.title)}

          <p style="margin: 0 0 14px 0; font-size: 10pt; line-height: 1.48; color: #1e293b;">
            ${this.formatSituationHtml(teil1.instruction)}
          </p>

          <div style="border: 1px solid #cbd5e1; border-radius: 14px; padding: 10px; background: #ffffff; text-align: center; margin-bottom: 14px;">
            <img src="${getExportImageSrc(teil1ImgUrl)}" alt="Aufgabe 1 Themenblasen" style="max-width: 100%; max-height: 310px; width: auto; height: auto; display: block; margin: 0 auto; border-radius: 8px;" />
          </div>

          ${
            teil1.bulletPoints && teil1.bulletPoints.length > 0
              ? `<ul style="margin: 0 0 14px 18px; padding: 0; font-size: 9.5pt; color: #1e293b; line-height: 1.45;">
                  ${teil1.bulletPoints.map((bp) => `<li>${this.escapeHtml(bp)}</li>`).join('')}
                </ul>`
              : ''
          }

          ${renderFooter('Aufgabe 1 &middot; Aufgabenbogen', `Seite ${1 + pageOffset} von ${resolvedTotalPages}`)}
        </div>
      `
          : ''
      }

      <!-- SPRECHEN AUFGABE 2 -->
      ${
        teil2
          ? `
        <div class="osd-page page-break-before">
          ${renderMasthead(`${this.escapeHtml(teil2.title).toUpperCase()} &middot; ${this.escapeHtml(examSet.serialNumber)}`)}
          ${renderDottedBanner(teil2.title, `insgesamt ${spec.perTaskMaxPoints} Punkte`)}

          <p style="margin: 0 0 8px 0; font-size: 10pt; line-height: 1.48; color: #1e293b;">
            ${this.formatSituationHtml(teil2.instruction)}
          </p>

          ${
            teil2Pics.length === 1
              ? `
                <div style="border: 1px solid #cbd5e1; border-radius: 14px; padding: 10px; background: #ffffff; text-align: center; margin: 12px 0 10px 0;">
                  <img src="${getExportImageSrc(teil2Pics[0].imageUrl)}" alt="${this.escapeHtml(teil2Pics[0].label)}" style="max-width: 100%; max-height: 410px; width: auto; height: auto; display: block; margin: 0 auto; border-radius: 8px;" />
                </div>
                ${
                  isA2
                    ? `<div style="font-size: 9pt; font-style: italic; color: #334155; margin-top: 6px;">Bereiten Sie sich auf das Gespr&auml;ch vor, Sie haben 10 Minuten Zeit.</div>`
                    : ''
                }
              `
              : `
                <ul style="margin: 0 0 14px 22px; padding: 0; color: #0f172a; font-size: 9.8pt; line-height: 1.55;">
                  ${teil2.bulletPoints.map((bp) => `<li>${this.escapeHtml(bp)}</li>`).join('')}
                </ul>

                <table style="width: 100%; border-collapse: separate; border-spacing: 16px 14px; margin: 0 -16px 8px -16px;">
                  <tr>
                    <td style="width: 50%; vertical-align: top;">
                      ${teil2Pics[0] ? renderCornerTabPic(teil2Pics[0], 0) : ''}
                    </td>
                    <td style="width: 50%; vertical-align: top;">
                      ${teil2Pics[1] ? renderCornerTabPic(teil2Pics[1], 1) : ''}
                    </td>
                  </tr>
                  ${
                    teil2Pics[2]
                      ? `<tr>
                          <td style="width: 50%; vertical-align: top;">
                            ${renderCornerTabPic(teil2Pics[2], 2)}
                          </td>
                          <td style="width: 50%;"></td>
                        </tr>`
                      : ''
                  }
                </table>
              `
          }

          ${renderFooter('Aufgabe 2 &middot; Aufgabenbogen', `Seite ${2 + pageOffset} von ${resolvedTotalPages}`)}
        </div>
      `
          : ''
      }

      <!-- SPRECHEN AUFGABE 3 (ONLY FOR EXAMS WITH 3 TASKS) -->
      ${
        teil3
          ? `
        <div class="osd-page page-break-before">
          ${renderMasthead(`${this.escapeHtml(teil3.title || 'AUFGABE 3 | MITEINANDER SPRECHEN').toUpperCase()} &middot; ${this.escapeHtml(examSet.serialNumber)}`)}
          ${renderDottedBanner(teil3.title, `insgesamt ${spec.perTaskMaxPoints} Punkte`)}

          <p style="margin: 0 0 14px 0; font-size: 10pt; line-height: 1.48; color: #1e293b;">
            ${this.formatSituationHtml(teil3.instruction)}
          </p>

          <div style="border: 1px solid #cbd5e1; border-radius: 14px; padding: 10px; background: #ffffff; text-align: center; margin-bottom: 14px;">
            <img src="${getExportImageSrc(teil3ImgUrl)}" alt="Aufgabe 3 Bild" style="max-width: 100%; max-height: 300px; width: auto; height: auto; display: block; margin: 0 auto; border-radius: 8px;" />
          </div>

          ${
            teil3.bulletPoints && teil3.bulletPoints.length > 0
              ? `<ul style="margin: 0 0 14px 18px; padding: 0; font-size: 9.5pt; color: #1e293b; line-height: 1.45;">
                  ${teil3.bulletPoints.map((bp) => `<li>${this.escapeHtml(bp)}</li>`).join('')}
                </ul>`
              : ''
          }

          ${renderFooter('Aufgabe 3 &middot; Aufgabenbogen (ohne L&ouml;sungen)', `Seite ${3 + pageOffset} von ${resolvedTotalPages}`)}
        </div>
      `
          : ''
      }
    `;
  }

  /**
   * Generates formatted Word (.doc) file for download
   */
  public static async downloadDocx(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    candidateDetails?: CandidateDetails,
    overrideIncludeAnswers?: boolean
  ): Promise<DownloadResult> {
    await ensureExamImagesReady([examSet]);
    await this.yieldToUi(16);
    const includeSolutions =
      scope === 'ANSWER_KEY' || (overrideIncludeAnswers ?? settings.includeAnswerKeyInExport);
    const htmlContent = this.generateHtmlExport(
      examSet,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const suffix = scope !== 'ANSWER_KEY' && includeSolutions ? '_mit_Loesungen' : '';
    const levelTag = isA2ExamSet(examSet) ? 'A2' : 'A1';
    const fileName = `${examSet.serialNumber}_${scopeLabel}${suffix}_${levelTag}_German_Exams.doc`;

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
  public static async downloadDirectPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers?: boolean,
    candidateDetails?: CandidateDetails
  ): Promise<DownloadResult> {
    await ensureExamImagesReady([examSet]);
    await this.yieldToUi(16);
    const includeSolutions =
      scope === 'ANSWER_KEY' || (overrideIncludeAnswers ?? settings.includeAnswerKeyInExport);
    const blob =
      scope === 'ANSWER_KEY'
        ? PdfGenerator.generateSolutionPdfBlob(examSet, 'FULL_BOOKLET', settings)
        : PdfGenerator.generateExamPdfBlob(
            examSet,
            scope,
            settings,
            includeSolutions,
            candidateDetails
          );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const suffix = scope !== 'ANSWER_KEY' && includeSolutions ? '_mit_Loesungen' : '';
    const levelTag = isA2ExamSet(examSet) ? 'A2' : 'A1';
    const fileName = `${examSet.serialNumber}_${scopeLabel}${suffix}_${levelTag}_German_Exams.pdf`;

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
  public static async downloadSolutionPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): Promise<DownloadResult> {
    await ensureExamImagesReady([examSet]);
    await this.yieldToUi(16);
    const blob = PdfGenerator.generateSolutionPdfBlob(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const levelTag = isA2ExamSet(examSet) ? 'A2' : 'A1';
    const fileName = `${examSet.serialNumber}_${scopeLabel}_Musterloesung_${levelTag}.pdf`;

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
  public static async downloadOmnibusPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Promise<DownloadResult> {
    await ensureExamImagesReady(examSets);
    await this.yieldToUi(24);
    const blob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? '_mit_Loesungen' : '';
    const batchTag = this.getBatchLevelTag(examSets);
    const fileName = `${batchTag}_German_Exams_Alle_${examSets.length}_${scopeLabel}${suffix}_Gesamtausgabe.pdf`;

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
  public static async printOrSaveA4Pdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    candidateDetails?: CandidateDetails,
    overrideIncludeAnswers?: boolean
  ): Promise<DownloadResult> {
    await ensureExamImagesReady([examSet]);
    const includeSolutions =
      scope === 'ANSWER_KEY' || (overrideIncludeAnswers ?? settings.includeAnswerKeyInExport);
    const htmlContent = this.generateHtmlExport(
      examSet,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const suffix = scope !== 'ANSWER_KEY' && includeSolutions ? '_mit_Loesungen' : '';
    const levelTag = isA2ExamSet(examSet) ? 'A2' : 'A1';
    const fileName = `${examSet.serialNumber}_${scopeLabel}${suffix}_${levelTag}_German_Exams.pdf`;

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
      isPrintAction: true,
    };
  }

  /**
   * Downloads standalone A4 HTML file for offline viewing and printing
   */
  public static async downloadHtml(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    candidateDetails?: CandidateDetails,
    overrideIncludeAnswers?: boolean
  ): Promise<DownloadResult> {
    await ensureExamImagesReady([examSet]);
    await this.yieldToUi(16);
    const includeSolutions =
      scope === 'ANSWER_KEY' || (overrideIncludeAnswers ?? settings.includeAnswerKeyInExport);
    const htmlContent = this.generateHtmlExport(
      examSet,
      scope,
      settings,
      candidateDetails,
      overrideIncludeAnswers
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett_Pruefungssatz' : scope;
    const suffix = scope !== 'ANSWER_KEY' && includeSolutions ? '_mit_Loesungen' : '';
    const levelTag = isA2ExamSet(examSet) ? 'A2' : 'A1';
    const fileName = `${examSet.serialNumber}_${scopeLabel}${suffix}_${levelTag}_German_Exams.html`;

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
  public static async downloadModuleBatchDocx(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Promise<DownloadResult> {
    await ensureExamImagesReady(examSets);
    await this.yieldToUi(24);
    const htmlContent = this.generateBatchModuleHtml(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const batchTag = this.getBatchLevelTag(examSets);
    const fileName = `${batchTag}_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.doc`;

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
  public static async printOrSaveModuleBatchPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Promise<DownloadResult> {
    await ensureExamImagesReady(examSets);
    await this.yieldToUi(24);
    const htmlContent = this.generateBatchModuleHtml(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const batchTag = this.getBatchLevelTag(examSets);
    const fileName = `${batchTag}_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.pdf`;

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
      isPrintAction: true,
    };
  }

  /**
   * Downloads standalone A4 HTML file for a batch of exam sets
   */
  public static async downloadModuleBatchHtml(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): Promise<DownloadResult> {
    await ensureExamImagesReady(examSets);
    await this.yieldToUi(24);
    const htmlContent = this.generateBatchModuleHtml(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
    );
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Komplett' : scope;
    const suffix = scope === 'ANSWER_KEY' || overrideIncludeAnswers ? 'mit_Loesungen' : 'Aufgaben';
    const batchTag = this.getBatchLevelTag(examSets);
    const fileName = `${batchTag}_German_Exams_Alle_${examSets.length}_${scopeLabel}_${suffix}.html`;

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
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails,
    onProgress?: (status: string) => void
  ): Promise<DownloadResult> {
    const lang = settings.appLanguage;
    onProgress?.(
      lang === 'en'
        ? `Loading exam images for ${examSets.length} sets...`
        : `Lade Prüfungsbilder für ${examSets.length} Sätze...`
    );
    await ensureExamImagesReady(examSets);
    await this.yieldToUi(24);

    const zip = new JSZip();
    const scopeLabel =
      scope === 'FULL_BOOKLET'
        ? 'Komplett'
        : scope === 'ANSWER_KEY'
        ? 'Loesungen_Bewertung'
        : scope;

    // 1. Add Master Omnibus PDF containing all sets & model solutions
    onProgress?.(
      lang === 'en'
        ? `Building Master Omnibus PDF (${examSets.length} sets)...`
        : `Erstelle Gesamtausgabe-PDF (${examSets.length} Sätze)...`
    );
    await this.yieldToUi(10);
    const omnibusPdfBlob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers,
      candidateDetails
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
        onProgress?.(
          lang === 'en'
            ? `Generating Exam PDF ${idx + 1}/${examSets.length} (${exam.serialNumber})...`
            : `Erstelle Prüfungs-PDF ${idx + 1}/${examSets.length} (${exam.serialNumber})...`
        );
        if (idx % 2 === 0) {
          await this.yieldToUi(0);
        }
        const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const examPdfBlob = PdfGenerator.generateExamPdfBlob(
          exam,
          scope,
          settings,
          false,
          candidateDetails
        );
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
        onProgress?.(
          lang === 'en'
            ? `Generating Answer Key PDF ${idx + 1}/${examSets.length} (${exam.serialNumber})...`
            : `Erstelle Lösungs-PDF ${idx + 1}/${examSets.length} (${exam.serialNumber})...`
        );
        if (idx % 2 === 0) {
          await this.yieldToUi(0);
        }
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

    onProgress?.(
      lang === 'en'
        ? `Compressing PDF archive...`
        : `Komprimiere PDF-ZIP-Archiv...`
    );
    await this.yieldToUi(10);
    const blob = await zip.generateAsync({ type: 'blob' });
    const batchTag = this.getBatchLevelTag(examSets);
    const fileName = `${batchTag}_German_Exams_Alle_${examSets.length}_${scopeLabel}_PDF_Paket.zip`;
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
    overrideIncludeAnswers: boolean = settings.includeAnswerKeyInExport,
    candidateDetails?: CandidateDetails
  ): string {
    const hasBatchAnswers = scope === 'ANSWER_KEY' || overrideIncludeAnswers;
    const hasA2 = examSets.some((e) => isA2ExamSet(e));
    const hasA1 = examSets.some((e) => !isA2ExamSet(e));
    const levelLabel = hasA1 && hasA2 ? 'A1 & A2' : hasA2 ? 'A2' : 'A1';
    const scopeLabel =
      scope === 'OSD_A2_SPRECHEN'
        ? 'ÖSD SPRECHEN EXAMS (A2)'
        : scope === 'OSD_SPRECHEN'
        ? 'ÖSD SPRECHEN EXAMS (A1)'
        : scope === 'ANSWER_KEY'
        ? `LÖSUNGEN & BEWERTUNGSBÖGEN (ÖSD ${levelLabel} SPRECHEN)`
        : `KOMPLETTES PRÜFUNGSHEFT (ÖSD ${levelLabel} SPRECHEN)`;

    const totalTasksCount = examSets.reduce((acc, s) => acc + s.sprechenTeile.length, 0);
    const totalTasksLabel =
      scope === 'ANSWER_KEY'
        ? `${examSets.length} Sätze (Musterdialoge & Bewertung)`
        : `${totalTasksCount} Aufgaben (ÖSD ${levelLabel} Sprechen)`;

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
              ${levelLabel} GERMAN EXAMS &mdash; ÖSD ZERTIFIKAT ${levelLabel}
            </div>
            <div style="font-size: 11pt; font-weight: bold; color: #1E3A8A; margin-top: 5px;">
              GEMEINSAMER EUROPÄISCHER REFERENZRAHMEN FÜR SPRACHEN (CEFR ${levelLabel})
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
              <strong>Umfang:</strong> Alle ${examSets.length} Prüfungssätze (${this.escapeHtml(rangeLabel)})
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
              <strong>Drucknorm:</strong> DIN A4 Portrait (210 &times; 297 mm, 12mm/14mm Ränder)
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
                  <strong>Satz ${idx + 1} (${this.escapeHtml(e.serialNumber)}):</strong> ${this.escapeHtml(
                    e.title.replace(/^(?:Prüfungssatz|ÖSD\s+(?:A1|A2)\s+Satz|(?:A1|A2)\s+Satz) \d+:\s*/i, '')
                  )}
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div style="margin-top: 25px; border-top: 1px solid #ccc; padding-top: 8px; font-size: 8pt; color: #555; display: flex; justify-content: space-between;">
            <span>${levelLabel} German Exams &bull; ÖSD Zertifikat ${levelLabel}</span>
            <span>Gesamtausgabe Modul ${scope} &bull; Zertifikat ${levelLabel}</span>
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
        return this.renderExamSetForBatch(
          exam,
          scope,
          effectiveSettings,
          index + 1,
          examSets.length,
          candidateDetails
        );
      })
      .join('');

    const documentContent = coverPageHtml + setsContent;

    return `<!DOCTYPE html>
<html lang="de" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>${levelLabel} German Exams - Gesamtausgabe ${scope} (Alle ${examSets.length} Sätze)</title>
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
      margin: 34pt 40pt 34pt 40pt;
      mso-header-margin: 28pt;
      mso-footer-margin: 28pt;
      mso-paper-source: 0;
    }
    div.WordSection1 {
      page: WordSection1;
    }
    @page {
      size: A4 portrait;
      margin: 12mm 14mm;
    }
    @media print {
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .osd-page {
        width: 100% !important;
        max-width: 100% !important;
        min-height: 270mm !important;
        margin: 0 !important;
        padding: 0 !important;
        box-shadow: none !important;
        border: none !important;
      }
      .exam-page-section {
        max-width: 100% !important;
        margin: 0 !important;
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
    totalSets: number,
    candidateDetails?: CandidateDetails
  ): string {
    const isA2 = isA2ExamSet(examSet);
    const spec = getSprechenSpec(isA2);
    const isAnswerKeyOnly = scope === 'ANSWER_KEY';
    const totalSetPages = (isAnswerKeyOnly ? 0 : 1) + examSet.sprechenTeile.length;

    let content = '';
    if (!isAnswerKeyOnly) {
      content += this.buildOsdTitelblattPageHtml(
        examSet,
        scope,
        setIndex,
        true,
        totalSetPages,
        candidateDetails
      );
      content += this.buildOsdSprechenPagesHtml(
        examSet,
        setIndex,
        true,
        false,
        1,
        totalSetPages,
        candidateDetails
      );
    }

    // Answers & Official Evaluation Rubrics section for this exam set
    if (isAnswerKeyOnly || settings.includeAnswerKeyInExport) {
      content += `
        <div class="exam-page-section page-break-before">
          <div class="page-top-meta">
            <span class="meta-left">LÖSUNGSSCHLÜSSEL &amp; BEWERTUNG &bull; SATZ ${setIndex} / ${totalSets}</span>
            <span class="meta-right">${this.escapeHtml(examSet.serialNumber)} &bull; ${spec.level} SPRECHEN</span>
          </div>
          <h2 class="part-header" style="color: #1E3A8A; font-size: 15pt; border-bottom: 2px solid #1E3A8A; padding-bottom: 4px;">
            Amtliche Musterlösungen &amp; Bewertungsschema &bull; Satz ${setIndex}: ${this.escapeHtml(examSet.title)}
          </h2>

          <h3 class="part-header" style="margin-top: 20px; font-size: 11pt; color: #0f172a;">Modul Sprechen &mdash; Musterdialoge, Redemittel &amp; Bewertungsschema</h3>
          ${this.renderSprechenSolutionCardsHtml(examSet, 'osd-card osd-q-item')}
          <div class="osd-card osd-q-item">
            <table class="osd-dotted-banner" style="margin-bottom: 0;">
              <tr>
                <td style="text-align: left;">BEWERTUNG SPRECHEN &middot; NUR F&Uuml;R DIE PR&Uuml;FUNGSKOMMISSION (${spec.timing.totalPoints} PUNKTE)</td>
              </tr>
            </table>
            <div class="osd-card-body">
              <table class="osd-rubric-table">
                ${spec.rubricRows
                  .map(
                    (r) => `
                  <tr>
                    <td style="width: 215px; font-weight: bold;">${r.part}:</td>
                    <td>${r.criteria}</td>
                    <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${r.total}</td>
                  </tr>
                `
                  )
                  .join('')}
              </table>
              <div class="osd-rubric-summary">
                GESAMTERGEBNIS: [&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ${spec.timing.totalPoints} Punkte] &nbsp;&nbsp;&nbsp;
                STATUS: [&nbsp;&nbsp;] BESTANDEN (ab ${spec.timing.passingPoints} P.) &nbsp;&nbsp; [&nbsp;&nbsp;] NICHT BESTANDEN
              </div>
            </div>
          </div>
          ${this.renderSprechenTipsHtml('osd-card osd-q-item', isA2)}

          <div class="page-footer-meta">
            <span class="footer-left">${spec.level} German Exams &bull; ÖSD Zertifikat ${spec.level}</span>
            <span class="footer-right">Satz ${setIndex} &bull; Lösungen &amp; Bewertung &bull; <em>${spec.timing.versionCode}</em></span>
          </div>
        </div>
      `;
    }

    return content;
  }

  /**
   * Generates authentic ÖSD Zertifikat (A1 & A2) HTML layout
   */
  public static generateHtmlExport(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    candidateDetails?: CandidateDetails,
    overrideIncludeAnswers?: boolean
  ): string {
    const isA2 = isA2ExamSet(examSet);
    const spec = getSprechenSpec(isA2);
    const isAnswerKeyOnly = scope === 'ANSWER_KEY';
    const includeSolutionsAppendix =
      !isAnswerKeyOnly && (overrideIncludeAnswers ?? settings.includeAnswerKeyInExport);
    const examPagesCount = (isAnswerKeyOnly ? 0 : 1) + examSet.sprechenTeile.length;

    const renderSprechen = (pageOffset: number) =>
      this.buildOsdSprechenPagesHtml(
        examSet,
        1,
        true,
        false,
        pageOffset,
        examPagesCount,
        candidateDetails
      );

    // Official Solutions Sheet (Lösungsschlüssel) — rendered standalone for ANSWER_KEY or appended after a page break
    const renderAnswerKey = (withPageBreak: boolean = false) => `
      <div class="exam-page-section${withPageBreak ? ' page-break-before' : ''}">
        <div class="page-top-meta">
          <span class="meta-left">PRÜFUNGSSATZ (${spec.level})</span>
          <span class="meta-right">OFFIZIELLER LÖSUNGSSCHLÜSSEL</span>
        </div>
        <h2 class="part-header" style="color: #000; font-size: 16pt;">Lösungsschlüssel &bull; ${this.escapeHtml(examSet.serialNumber)}</h2>

        <h3 class="part-header" style="margin-top: 20px; font-size: 12pt; color: #0f172a;">Modul Sprechen &mdash; Musterdialoge, Redemittel &amp; Bewertungsschema</h3>
        ${this.renderSprechenSolutionCardsHtml(examSet, 'osd-card')}
        <div class="osd-card">
          <table class="osd-dotted-banner" style="margin-bottom: 0;">
            <tr>
              <td style="text-align: left;">BEWERTUNG SPRECHEN &middot; NUR F&Uuml;R DIE PR&Uuml;FUNGSKOMMISSION (${spec.timing.totalPoints} PUNKTE)</td>
            </tr>
          </table>
          <div class="osd-card-body">
            <table class="osd-rubric-table">
              ${spec.rubricRows
                .map(
                  (r) => `
                <tr>
                  <td style="width: 215px; font-weight: bold;">${r.part}:</td>
                  <td>${r.criteria}</td>
                  <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${r.total}</td>
                </tr>
              `
                )
                .join('')}
            </table>
            <div class="osd-rubric-summary">
              GESAMTERGEBNIS: [&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ${spec.timing.totalPoints} Punkte] &nbsp;&nbsp;&nbsp;
              STATUS: [&nbsp;&nbsp;] BESTANDEN (ab ${spec.timing.passingPoints} P.) &nbsp;&nbsp; [&nbsp;&nbsp;] NICHT BESTANDEN
            </div>
          </div>
        </div>
        ${this.renderSprechenTipsHtml('osd-card', isA2)}

        <div class="page-footer-meta">
          <span class="footer-left">${spec.level} German Exams &bull; ÖSD Zertifikat ${spec.level}</span>
          <span class="footer-right">Lösungen &bull; <em>${spec.timing.versionCode}</em></span>
        </div>
      </div>
    `;

    // Combine sections according to requested scope (exam task sheets stay answer-free; solutions appear in a separate appendix page when enabled)
    let documentContent = '';
    if (isAnswerKeyOnly) {
      documentContent += renderAnswerKey(false);
    } else {
      documentContent += this.buildOsdTitelblattPageHtml(
        examSet,
        scope,
        1,
        false,
        examPagesCount,
        candidateDetails
      );
      documentContent += renderSprechen(1);
      if (includeSolutionsAppendix) {
        documentContent += renderAnswerKey(true);
      }
    }

    return `<!DOCTYPE html>
<html lang="de" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>${examSet.title} - ${spec.level} German Exams</title>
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
      margin: 34pt 40pt 34pt 40pt; /* Top/Bottom 12mm, Left/Right 14mm */
      mso-header-margin: 28pt;
      mso-footer-margin: 28pt;
      mso-paper-source: 0;
    }
    div.WordSection1 {
      page: WordSection1;
    }

    /* Global Visual Standards strictly adhering to A4 Portrait specifications */
    @page {
      size: A4 portrait;
      margin: 12mm 14mm;
    }
    @media print {
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .osd-page {
        width: 100% !important;
        max-width: 100% !important;
        min-height: 270mm !important;
        margin: 0 !important;
        padding: 0 !important;
        box-shadow: none !important;
        border: none !important;
      }
      .exam-page-section {
        max-width: 100% !important;
        margin: 0 !important;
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
