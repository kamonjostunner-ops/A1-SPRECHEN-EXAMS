import React from 'react';
import { Square, Volume2 } from 'lucide-react';
import { AppStrings } from '../data/appStrings';
import { OSD_A2_ANSWER_KEY_TIPS_EN, OSD_ANSWER_KEY_TIPS_EN } from '../data/sprechenSpec';
import { AppLanguage, SprechenTeil } from '../types/exam';
import {
  pairDialogueLines,
  pairPictureQuestionAnswers,
  pairTopicAnswers,
  splitAnswerBlocksByPictures,
} from '../utils/osdAnswerHelpers';

function renderSituationText(text: string): React.ReactNode {
  const trimmed = text.trim();
  if (/^Situation:/i.test(trimmed)) {
    const rest = trimmed.replace(/^Situation:\s*/i, '');
    return (
      <>
        <strong className="font-bold text-slate-950 dark:text-white">Situation:</strong>{' '}
        <span>{rest}</span>
      </>
    );
  }
  return trimmed;
}

interface OsdQuestionPaperHeaderProps {
  rightTopLabel?: string;
}

export const OsdQuestionPaperHeader: React.FC<OsdQuestionPaperHeaderProps> = ({
  rightTopLabel = 'insgesamt ca. 10 Minuten, max. 25 Punkte',
}) => {
  return (
    <div className="mb-3">
      {/* Official ÖSD Gray Pill Bar + Mouth Icon */}
      <div className="flex flex-wrap items-center pb-1.5">
        <div className="relative flex h-8 min-w-[210px] sm:min-w-[270px] items-center rounded border border-slate-400 bg-slate-200/80 px-2 dark:border-slate-600 dark:bg-slate-800">
          <div className="flex h-9 w-12 -my-1 items-center justify-center rounded-full border border-slate-500 bg-white shadow-xs dark:border-slate-500 dark:bg-slate-100">
            <img
              src="/assets/osd/sprechen_icon.png"
              alt="Sprechen"
              className="h-6 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bold "Sprechen" + Right-Aligned Duration/Points */}
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
          Sprechen
        </div>
        <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 tabular-nums">
          {rightTopLabel}
        </div>
      </div>
    </div>
  );
};

interface OsdDottedTaskBannerProps {
  title: string;
  rightLabel?: string;
  action?: React.ReactNode;
}

export const OsdDottedTaskBanner: React.FC<OsdDottedTaskBannerProps> = ({
  title,
  rightLabel,
  action,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-[1.5px] border-solid border-slate-700 bg-slate-100/80 px-3 py-1.5 dark:border-slate-500 dark:bg-slate-800/70">
      <h3 className="text-sm sm:text-[15px] font-bold text-slate-950 dark:text-white">
        {title}
      </h3>
      <div className="flex items-center gap-2.5">
        {rightLabel && (
          <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            {rightLabel}
          </span>
        )}
        {action}
      </div>
    </div>
  );
};

interface OsdQuestionTaskBodyProps {
  teil: SprechenTeil;
  lang: AppLanguage;
  isA2?: boolean;
  showEnglish?: boolean;
  onToggleEnglish?: () => void;
  selectedBildNum?: number;
  onSelectBild?: (num: number) => void;
}

export const OsdQuestionTaskBody: React.FC<OsdQuestionTaskBodyProps> = ({
  teil,
  lang,
  isA2 = false,
  showEnglish = false,
  onToggleEnglish,
  selectedBildNum,
  onSelectBild,
}) => {
  const rightPointsLabel =
    teil.teilNumber === 1
      ? undefined
      : isA2
      ? 'insgesamt 10 Punkte'
      : 'insgesamt 25 Punkte';

  return (
    <div>
      <OsdDottedTaskBanner
        title={teil.title}
        rightLabel={rightPointsLabel}
        action={
          teil.instructionEn && onToggleEnglish ? (
            <button
              type="button"
              onClick={onToggleEnglish}
              className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
            >
              {showEnglish ? 'EN aus' : 'EN'}
            </button>
          ) : undefined
        }
      />

      {/* Clean Situation Prose matching PDF */}
      <div className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
        <p>{renderSituationText(teil.instruction)}</p>

        {showEnglish && teil.instructionEn && (
          <p className="border-l-2 border-red-600 pl-3 text-sm font-bold text-red-700 dark:text-red-400">
            {teil.instructionEn}
          </p>
        )}

        {/* Aufgabe 2 4-bullet questions (exact PDF Page 11 layout) */}
        {teil.bulletPoints.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-6 text-[14px] text-slate-800 dark:text-slate-200">
            {teil.bulletPoints.map((bp, idx) => (
              <li key={idx}>{bp}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Pictures Area — Pure Question Visuals, Zero Answer Spoilers */}
      {teil.images && teil.images.length > 0 && (
        <div className="mt-5">
          {teil.images.length === 1 ? (
            <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white p-3 shadow-md dark:border-slate-700 dark:bg-slate-950">
              <img
                src={teil.images[0].imageUrl}
                alt={teil.images[0].label}
                className="mx-auto max-h-[380px] w-auto rounded-lg object-contain"
              />
            </div>
          ) : (
            <div>
              {typeof selectedBildNum === 'number' && onSelectBild && (
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>
                    {lang === 'en'
                      ? 'Click a picture (1, 2 or 3) to choose it for your presentation:'
                      : 'Klicken Sie ein Bild (1, 2 oder 3) zur Auswahl an:'}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    {lang === 'en' ? `Chosen: ${selectedBildNum}` : `Ausgewählt: Bild ${selectedBildNum}`}
                  </span>
                </div>
              )}

              {/* PDF Page 11 2+1 Grid with Square Dark-Gray Corner Tabs */}
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {teil.images.map((pic, pIdx) => {
                  const picNum = pic.number || pIdx + 1;
                  const isChosen =
                    typeof selectedBildNum === 'number' && selectedBildNum === picNum;
                  const interactive = Boolean(onSelectBild);

                  const cardInner = (
                    <div className="inline-block w-full text-left">
                      <div className="inline-flex h-7 w-7 items-center justify-center bg-neutral-600 text-sm font-bold text-white shadow-xs">
                        {picNum}
                      </div>
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden rounded-xl border bg-white shadow-md transition dark:bg-slate-950 ${
                          isChosen
                            ? 'border-blue-700 ring-2 ring-amber-400'
                            : 'border-slate-400/80 dark:border-slate-700'
                        }`}
                      >
                        <img
                          src={pic.imageUrl}
                          alt={`Bild ${picNum}`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  );

                  if (interactive && onSelectBild) {
                    return (
                      <button
                        key={pic.id}
                        type="button"
                        onClick={() => onSelectBild(picNum)}
                        className="text-left focus:outline-hidden group"
                      >
                        {cardInner}
                      </button>
                    );
                  }

                  return <div key={pic.id}>{cardInner}</div>;
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface OsdAnswerSectionCardProps {
  teil: SprechenTeil;
  lang: AppLanguage;
  isA2?: boolean;
  showEnglish: boolean;
  onToggleEnglish?: () => void;
  isPlaying?: boolean;
  onToggleAudio?: () => void;
}

function renderStyledDialogueLine(line: string, idx: number): React.ReactNode {
  const trimmed = line.trim();
  if (!trimmed) return null;

  const examinerMatch = trimmed.match(/^(Examiner|A):\s*(.*)$/i);
  if (examinerMatch) {
    return (
      <p key={idx} className="text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
        <strong className="font-extrabold text-red-700 dark:text-red-400">
          {examinerMatch[1]}:
        </strong>{' '}
        <span>{examinerMatch[2]}</span>
      </p>
    );
  }
  const studentMatch = trimmed.match(/^(Student|B):\s*(.*)$/i);
  if (studentMatch) {
    return (
      <p key={idx} className="text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
        <strong className="font-extrabold text-blue-800 dark:text-sky-400">
          {studentMatch[1]}:
        </strong>{' '}
        <span className="font-semibold">{studentMatch[2]}</span>
      </p>
    );
  }
  if (/^[1-4]\.\s+/.test(trimmed)) {
    const match = trimmed.match(/^([1-4]\.\s+[^?]+\?)\s*(.*)$/);
    if (match) {
      return (
        <div key={idx} className="mt-2 first:mt-0">
          <div className="text-xs sm:text-sm font-bold text-red-700 dark:text-red-400">
            {match[1]}
          </div>
          {match[2] && (
            <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
              {match[2]}
            </p>
          )}
        </div>
      );
    }
  }
  if (/^Bild\s+\d+/i.test(trimmed) || /^Picture\s+\d+/i.test(trimmed)) {
    return (
      <div
        key={idx}
        className="mt-4 first:mt-0 border-b border-slate-200 pb-1 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-900 dark:border-slate-700 dark:text-white"
      >
        {trimmed}
      </div>
    );
  }
  if (/^•\s+/.test(trimmed)) {
    return (
      <div
        key={idx}
        className="mt-3 first:mt-0 inline-block rounded-full border border-slate-400 bg-slate-50 px-3 py-0.5 text-xs font-bold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
      >
        {trimmed.replace(/^•\s+/, '')}
      </div>
    );
  }

  return (
    <p key={idx} className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
      {trimmed}
    </p>
  );
}

export const OsdAnswerSectionCard: React.FC<OsdAnswerSectionCardProps> = ({
  teil,
  lang,
  isA2 = false,
  showEnglish,
  onToggleEnglish,
  isPlaying = false,
  onToggleAudio,
}) => {
  const isMultiImageTask = Boolean(teil.images && teil.images.length > 1);
  const isTopicBubbleTask =
    !isMultiImageTask &&
    (teil.teilNumber === 1 || /^\s*•\s+/.test(teil.sampleDialogueOrSpeech));
  const pairedDeBlocks = isMultiImageTask && teil.images
    ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeech, teil.images)
    : [];
  const pairedEnBlocks = isMultiImageTask && teil.images && teil.sampleDialogueOrSpeechEn
    ? splitAnswerBlocksByPictures(teil.sampleDialogueOrSpeechEn, teil.images)
    : [];
  const pairedTopics = isTopicBubbleTask
    ? pairTopicAnswers(teil.sampleDialogueOrSpeech, teil.sampleDialogueOrSpeechEn)
    : [];
  const pairedTurns =
    !isMultiImageTask && !isTopicBubbleTask
      ? pairDialogueLines(teil.sampleDialogueOrSpeech, teil.sampleDialogueOrSpeechEn)
      : [];

  return (
    <div className="rounded-xl border border-slate-300 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <OsdDottedTaskBanner
        title={teil.title}
        rightLabel={isA2 ? 'Musterlösung · max. 10 P.' : 'Musterlösung · max. 25 P.'}
        action={
          <div className="flex items-center gap-1.5">
            {teil.sampleDialogueOrSpeechEn && onToggleEnglish && (
              <button
                type="button"
                onClick={onToggleEnglish}
                className="rounded border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
              >
                {showEnglish
                  ? lang === 'en'
                    ? 'Hide EN'
                    : 'EN ausblenden'
                  : lang === 'en'
                  ? 'Show EN'
                  : 'EN zeigen'}
              </button>
            )}
            {onToggleAudio && (
              <button
                type="button"
                onClick={onToggleAudio}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 text-[11px] font-bold text-white transition ${
                  isPlaying ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-800 hover:bg-blue-900'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    <span>{lang === 'en' ? 'Stop' : 'Stopp'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3 w-3" />
                    <span>{lang === 'en' ? 'Audio' : 'Anhören'}</span>
                  </>
                )}
              </button>
            )}
          </div>
        }
      />

      {/* Visual Reference Layout matching PDF Pages 12-32 */}
      <div className="mt-4">
        {isMultiImageTask && teil.images ? (
          /* Aufgabe 2: Each Photo attached beside its own Answers with English below EACH answer */
          <div className="space-y-4">
            {teil.images.map((pic, pIdx) => {
              const picNum = pic.number || pIdx + 1;
              const deBlock = pairedDeBlocks[pIdx] || '';
              const enBlock = pairedEnBlocks[pIdx] || '';
              const pairedBlock = pairPictureQuestionAnswers(deBlock, enBlock);

              return (
                <div
                  key={pic.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-5">
                      <div className="inline-flex h-6 w-6 items-center justify-center bg-neutral-600 text-xs font-bold text-white">
                        {picNum}
                      </div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950">
                        <img
                          src={pic.imageUrl}
                          alt={`Bild ${picNum}`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="space-y-2.5 md:col-span-7">
                      {pairedBlock.headingDe && (
                        <div className="border-b border-slate-200 pb-1 dark:border-slate-700">
                          <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-900 dark:text-white">
                            {pairedBlock.headingDe}
                          </div>
                          {showEnglish && pairedBlock.headingEn && (
                            <div className="text-[11px] italic text-slate-500 dark:text-slate-400">
                              {pairedBlock.headingEn}
                            </div>
                          )}
                        </div>
                      )}

                      {pairedBlock.items.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          {item.questionDe ? (
                            <>
                              <div className="text-xs sm:text-sm font-bold text-red-700 dark:text-red-400">
                                {item.questionDe}
                              </div>
                              {item.answerDe && (
                                <p className="text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                                  {item.answerDe}
                                </p>
                              )}
                            </>
                          ) : (
                            renderStyledDialogueLine(item.rawDe, idx)
                          )}

                          {showEnglish && (item.answerEn || item.rawEn) && (
                            <p className="border-l-2 border-slate-300 pl-2.5 text-xs italic leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-400">
                              {item.questionEn && (
                                <span className="font-semibold text-slate-700 dark:text-slate-300">
                                  {item.questionEn}{' '}
                                </span>
                              )}
                              {item.answerEn || item.rawEn}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : teil.teilNumber === 3 && teil.images?.[0] ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950">
                <img
                  src={teil.images[0].imageUrl}
                  alt={teil.images[0].label}
                  className="w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-2.5 md:col-span-7">
              {pairedTurns.map((turn, i) => (
                <div key={i} className="space-y-0.5">
                  {renderStyledDialogueLine(turn.deLine, i)}
                  {showEnglish && turn.enLine && (
                    <p className="border-l-2 border-slate-300 pl-2.5 text-xs italic leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-400">
                      {turn.enLine}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {teil.images && teil.images.length > 0 && (
              <div className="grid grid-cols-1 gap-3">
                {teil.images.map((pic) => (
                  <div key={pic.id} className="inline-block">
                    <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-950">
                      <img
                        src={pic.imageUrl}
                        alt={pic.label}
                        className={`mx-auto w-auto object-contain ${
                          isA2 && teil.teilNumber === 2 ? 'max-h-[340px]' : 'max-h-48'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950/60">
              {isTopicBubbleTask
                ? pairedTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="space-y-1 border-b border-slate-200/80 pb-2.5 last:border-b-0 last:pb-0 dark:border-slate-800"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full border border-slate-400 bg-white px-3 py-0.5 text-xs font-bold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white">
                          {topic.topicDe.replace(/^•\s+/, '')}
                        </span>
                        {showEnglish && topic.topicEn && (
                          <span className="text-xs font-medium italic text-slate-500 dark:text-slate-400">
                            ({topic.topicEn.replace(/^•\s+/, '')})
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                        {topic.answerDe}
                      </p>
                      {showEnglish && topic.answerEn && (
                        <p className="border-l-2 border-slate-300 pl-2.5 text-xs italic leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-400">
                          {topic.answerEn}
                        </p>
                      )}
                    </div>
                  ))
                : pairedTurns.map((turn, i) => (
                    <div key={i} className="space-y-0.5">
                      {renderStyledDialogueLine(turn.deLine, i)}
                      {showEnglish && turn.enLine && (
                        <p className="border-l-2 border-slate-300 pl-2.5 text-xs italic leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-400">
                          {turn.enLine}
                        </p>
                      )}
                    </div>
                  ))}
            </div>
          </div>
        )}
      </div>

      {teil.usefulPhrases.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {AppStrings.usefulPhrasesLabel(lang)}:
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {teil.usefulPhrases.map((phrase, idx) => {
              const phraseEn = teil.usefulPhrasesEn?.[idx];
              return (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <div className="text-xs font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {phrase}
                  </div>
                  {showEnglish && phraseEn && (
                    <p className="mt-1 border-l-2 border-slate-300 pl-2 text-[11px] italic leading-snug text-slate-600 dark:border-slate-600 dark:text-slate-400">
                      {phraseEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const OsdAnswerSheetTipsCard: React.FC<{ isA2?: boolean }> = ({
  isA2 = false,
}) => {
  const tips = isA2 ? OSD_A2_ANSWER_KEY_TIPS_EN : OSD_ANSWER_KEY_TIPS_EN;
  return (
    <div className="overflow-hidden rounded-xl border border-amber-300/80 bg-white shadow-xs dark:border-amber-800/60 dark:bg-slate-900">
      <div className="border-b border-amber-200 bg-amber-50/90 px-5 py-3 dark:border-amber-900/60 dark:bg-amber-950/40">
        <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-950 dark:text-amber-200">
          {tips.title}
        </div>
        <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300">
          {tips.subtitle}
        </p>
      </div>
      <div className="divide-y divide-slate-200 p-5 dark:divide-slate-800">
        {tips.groups.map((group) => (
          <div key={group.heading} className="py-3 first:pt-0 last:pb-0">
            <h4 className="text-xs sm:text-sm font-extrabold text-blue-900 dark:text-blue-300">
              {group.heading}
            </h4>
            <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {group.items.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <div>
                    <strong className="font-bold text-slate-950 dark:text-white">
                      {item.label}:
                    </strong>{' '}
                    <span>{item.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
