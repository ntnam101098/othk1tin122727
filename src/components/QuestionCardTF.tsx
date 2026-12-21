import React from 'react';
import { CheckCircle2, Flag, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { TrueFalseQuestion } from '../types/exam';

interface QuestionCardTFProps {
  question: TrueFalseQuestion;
  displayIndex: number;
  selectedMap: Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>;
  isSubmitted: boolean;
  isFlagged: boolean;
  onSelect: (
    questionId: string,
    statementKey: 'a' | 'b' | 'c' | 'd',
    value: boolean
  ) => void;
  onToggleFlag: (questionId: string) => void;
}

export const QuestionCardTF: React.FC<QuestionCardTFProps> = ({
  question,
  displayIndex,
  selectedMap,
  isSubmitted,
  isFlagged,
  onSelect,
  onToggleFlag,
}) => {
  const correctCount = isSubmitted
    ? question.statements.filter((s) => selectedMap[s.key] === s.isTrue).length
    : 0;

  return (
    <article
      id={`anchor-${question.id}`}
      className="scroll-mt-28 bg-white border border-[#D6EAF5] rounded-2xl p-5 sm:p-6"
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4B6780]">
          <span className="px-2.5 py-1 rounded-lg bg-[#FFFBE6] border border-[#FCEB92] font-extrabold text-[#854D0E] tabular-nums">
            Câu {displayIndex} (Đúng – Sai)
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {isSubmitted && (
            <div className="text-xs sm:text-sm font-bold tabular-nums">
              <span
                className={
                  correctCount === 4
                    ? 'text-[#0F8A5F]'
                    : correctCount >= 2
                    ? 'text-[#B45309]'
                    : 'text-[#C81E1E]'
                }
              >
                Đúng {correctCount}/4 ý
              </span>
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

      {/* Context */}
      <p className="text-sm sm:text-base font-semibold text-[#0F2940] leading-relaxed">
        {question.context}
      </p>

      {question.codeSnippet && (
        <pre className="mt-3 p-4 rounded-xl bg-[#0F2940] text-[#E6F7FF] font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{question.codeSnippet}</code>
        </pre>
      )}

      {/* Statements a, b, c, d */}
      <div className="mt-4 divide-y divide-[#E8F2F8] border border-[#D6EAF5] rounded-xl overflow-hidden">
        {question.statements.map((stmt) => {
          const chosen = selectedMap[stmt.key];
          const isAnswered = typeof chosen === 'boolean';
          const isCorrect = isSubmitted && chosen === stmt.isTrue;
          const isWrong = isSubmitted && isAnswered && chosen !== stmt.isTrue;

          return (
            <div
              key={stmt.key}
              className={`p-4 transition-colors ${
                isSubmitted
                  ? isCorrect
                    ? 'bg-[#ECFDF5]/60'
                    : 'bg-[#FFF5F5]/60'
                  : 'bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-5">
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-[15px] text-[#0F2940] leading-relaxed">
                    <span className="font-extrabold text-[#0369A1] mr-1.5">
                      {stmt.key})
                    </span>
                    {stmt.text}
                  </p>
                  {isSubmitted && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#4B6780]">
                      <span>Mức độ: {stmt.level}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#0F2940]">
                        Đáp án: {stmt.isTrue ? 'Đúng' : 'Sai'}
                      </span>
                      <span aria-hidden="true">·</span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#0F8A5F]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Chính xác
                        </span>
                      ) : isWrong ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#C81E1E]">
                          <XCircle className="w-3.5 h-3.5" />
                          Chưa đúng
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-[#B45309]">
                          <HelpCircle className="w-3.5 h-3.5" />
                          Chưa chọn
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Đúng / Sai Segmented Buttons */}
                <div
                  className="flex items-center gap-2 shrink-0"
                  role="group"
                  aria-label={`Chọn Đúng hoặc Sai cho ý ${stmt.key}`}
                >
                  {[
                    { value: true, label: 'Đúng' },
                    { value: false, label: 'Sai' },
                  ].map((btn) => {
                    const isSelected = chosen === btn.value;
                    const isAnswerMatch = stmt.isTrue === btn.value;

                    let btnStyle =
                      'border-[#C8E1EE] bg-white text-[#4B6780] hover:bg-[#EEF9FF] hover:text-[#0F2940]';

                    if (!isSubmitted && isSelected) {
                      btnStyle =
                        btn.value === true
                          ? 'border-[#0369A1] bg-[#80DFFF] text-[#0F2940] font-bold'
                          : 'border-[#C25E00] bg-[#FCEB92] text-[#0F2940] font-bold';
                    } else if (isSubmitted) {
                      if (isAnswerMatch) {
                        btnStyle =
                          'border-[#0F8A5F] bg-[#0F8A5F] text-white font-bold';
                      } else if (isSelected && !isAnswerMatch) {
                        btnStyle =
                          'border-[#FF5A5A] bg-[#FF5A5A] text-white font-bold';
                      } else {
                        btnStyle =
                          'border-[#E2EDF4] bg-[#F8FBFD] text-[#8DA3B5]';
                      }
                    }

                    return (
                      <button
                        key={btn.label}
                        type="button"
                        disabled={isSubmitted}
                        aria-pressed={isSelected}
                        onClick={() => onSelect(question.id, stmt.key, btn.value)}
                        className={`h-9 min-w-[74px] px-3 rounded-lg border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap disabled:cursor-default ${btnStyle}`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Per-statement Explanation after submit */}
              {isSubmitted && (
                <div className="mt-3 p-3 rounded-lg bg-[#FFFBE6] border border-[#FCEB92] text-xs sm:text-sm text-[#223C54] flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#854D0E] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{stmt.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};
