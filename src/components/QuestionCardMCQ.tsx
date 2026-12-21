import React from 'react';
import { CheckCircle2, Flag, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { ShuffledMCQ } from '../types/exam';

interface QuestionCardMCQProps {
  question: ShuffledMCQ;
  displayIndex: number;
  selectedOriginalId?: 'A' | 'B' | 'C' | 'D';
  isSubmitted: boolean;
  isFlagged: boolean;
  onSelect: (questionId: string, originalOptionId: 'A' | 'B' | 'C' | 'D') => void;
  onToggleFlag: (questionId: string) => void;
}

export const QuestionCardMCQ: React.FC<QuestionCardMCQProps> = ({
  question,
  displayIndex,
  selectedOriginalId,
  isSubmitted,
  isFlagged,
  onSelect,
  onToggleFlag,
}) => {
  const isCorrect =
    isSubmitted && selectedOriginalId === question.correctOptionId;
  const isUnanswered = isSubmitted && !selectedOriginalId;

  const correctDisplayOption = question.displayOptions.find(
    (opt) => opt.originalId === question.correctOptionId
  );

  return (
    <article
      id={`anchor-${question.id}`}
      className="scroll-mt-28 bg-white border border-[#D6EAF5] rounded-2xl p-5 sm:p-6 transition-colors"
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4B6780]">
          <span className="px-2.5 py-1 rounded-lg bg-[#EEF9FF] border border-[#80DFFF]/60 font-extrabold text-[#0369A1] tabular-nums">
            Câu {displayIndex}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {isSubmitted && (
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold">
              {isCorrect ? (
                <span className="inline-flex items-center gap-1 text-[#0F8A5F]">
                  <CheckCircle2 className="w-4 h-4" />
                  Chính xác
                </span>
              ) : isUnanswered ? (
                <span className="inline-flex items-center gap-1 text-[#B45309]">
                  <HelpCircle className="w-4 h-4" />
                  Chưa làm
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[#C81E1E]">
                  <XCircle className="w-4 h-4" />
                  Chưa đúng
                </span>
              )}
            </div>
          )}

          {!isSubmitted && (
            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              className={`h-8 px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                isFlagged
                  ? 'bg-[#FFF0F0] border-[#FF5A5A] text-[#C81E1E]'
                  : 'bg-white border-[#D6EAF5] text-[#4B6780] hover:bg-[#F6FBFE] hover:text-[#0F2940]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Prompt */}
      <p className="text-sm sm:text-base font-semibold text-[#0F2940] leading-relaxed">
        {question.prompt}
      </p>

      {question.codeSnippet && (
        <pre className="mt-3 p-4 rounded-xl bg-[#0F2940] text-[#E6F7FF] font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{question.codeSnippet}</code>
        </pre>
      )}

      {question.promptAfterCode && (
        <p className="mt-3 text-sm sm:text-base font-semibold text-[#0F2940] leading-relaxed">
          {question.promptAfterCode}
        </p>
      )}

      {/* Options in responsive 2-column grid on tablet/desktop */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.displayOptions.map((opt) => {
          const isSelected = selectedOriginalId === opt.originalId;
          const isThisCorrect = opt.originalId === question.correctOptionId;

          let cardClass =
            'border-[#D6EAF5] bg-white hover:bg-[#EEF9FF] hover:border-[#80DFFF] text-[#0F2940]';
          let letterClass = 'bg-[#EEF9FF] text-[#0369A1] border-[#80DFFF]/60';

          if (!isSubmitted && isSelected) {
            cardClass = 'border-[#0369A1] bg-[#EEF9FF] text-[#0F2940]';
            letterClass = 'bg-[#0369A1] text-white border-[#0369A1]';
          } else if (isSubmitted) {
            if (isThisCorrect) {
              cardClass = 'border-[#0F8A5F] bg-[#ECFDF5] text-[#0F2940]';
              letterClass = 'bg-[#0F8A5F] text-white border-[#0F8A5F]';
            } else if (isSelected && !isThisCorrect) {
              cardClass = 'border-[#FF5A5A] bg-[#FFF0F0] text-[#0F2940]';
              letterClass = 'bg-[#FF5A5A] text-white border-[#FF5A5A]';
            } else {
              cardClass = 'border-[#E6F0F6] bg-[#FAFCFE] text-[#4B6780]';
              letterClass = 'bg-[#F1F6FA] text-[#647D94] border-[#DDE8F0]';
            }
          }

          return (
            <button
              key={opt.originalId}
              type="button"
              disabled={isSubmitted}
              onClick={() => onSelect(question.id, opt.originalId)}
              aria-pressed={isSelected}
              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 disabled:cursor-default ${cardClass}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${letterClass}`}
              >
                {opt.displayLetter}
              </span>
              <span className="text-sm sm:text-[15px] leading-relaxed flex-1 break-words font-medium">
                {opt.text}
              </span>
              {isSubmitted && isThisCorrect && (
                <CheckCircle2
                  className="w-5 h-5 text-[#0F8A5F] shrink-0 mt-0.5"
                  aria-label="Đáp án đúng"
                />
              )}
              {isSubmitted && isSelected && !isThisCorrect && (
                <XCircle
                  className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5"
                  aria-label="Lựa chọn sai"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Post-submission Answer & Detailed Explanation */}
      {isSubmitted && (
        <div className="mt-4 p-4 rounded-xl bg-[#FFFBE6] border border-[#FCEB92] text-sm text-[#0F2940]">
          <div className="flex items-center gap-2 font-bold text-[#854D0E] mb-1.5">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>
              Đáp án đúng: {correctDisplayOption?.displayLetter} · Giải thích chi tiết
            </span>
          </div>
          <p className="text-[#223C54] leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </article>
  );
};
