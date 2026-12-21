import React from 'react';
import {
  ExamAnswers,
  GradingSummary,
  PracticalQuestion,
  SectionFilter,
  ShuffledMCQ,
  TrueFalseQuestion,
} from '../types/exam';

interface QuestionNavigatorProps {
  activePart: SectionFilter;
  part1Questions: ShuffledMCQ[];
  part2Questions: TrueFalseQuestion[];
  part3Questions: PracticalQuestion[];
  answers: ExamAnswers;
  flaggedIds: Record<string, boolean>;
  isSubmitted: boolean;
  grading: GradingSummary | null;
  onJumpTo: (questionId: string) => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  activePart,
  part1Questions,
  part2Questions,
  part3Questions,
  answers,
  flaggedIds,
  isSubmitted,
  grading,
  onJumpTo,
}) => {
  const getPart1Status = (q: ShuffledMCQ) => {
    const chosen = answers.part1[q.id];
    if (!isSubmitted) {
      return chosen ? 'answered' : 'empty';
    }
    return chosen === q.correctOptionId ? 'correct' : 'incorrect';
  };

  const getPart2Status = (q: TrueFalseQuestion) => {
    const map = answers.part2[q.id] || {};
    const count = Object.keys(map).length;
    if (!isSubmitted) {
      if (count === 4) return 'answered';
      if (count > 0) return 'partial';
      return 'empty';
    }
    const rightCount = q.statements.filter((s) => map[s.key] === s.isTrue).length;
    if (rightCount === 4) return 'correct';
    if (rightCount > 0) return 'partial';
    return 'incorrect';
  };

  const getPart3Status = (q: PracticalQuestion) => {
    const code = (answers.part3[q.id] || '').trim();
    if (!isSubmitted) {
      return code.length > 0 ? 'answered' : 'empty';
    }
    const detail = grading?.part3Details[q.id];
    if (!detail) return 'incorrect';
    if (detail.passedCount === detail.totalChecks) return 'correct';
    if (detail.passedCount > 0) return 'partial';
    return 'incorrect';
  };

  const styleByStatus = (status: string, isFlagged: boolean) => {
    if (!isSubmitted && isFlagged && status === 'empty') {
      return 'bg-[#FFF0F0] border-[#FF5A5A] text-[#C81E1E] font-bold';
    }
    switch (status) {
      case 'answered':
        return 'bg-[#FA9A33] border-[#FA9A33] text-white font-bold';
      case 'correct':
        return 'bg-[#0F8A5F] border-[#0F8A5F] text-white font-bold';
      case 'partial':
        return 'bg-[#FCEB92] border-[#FA9A33] text-[#0F2940] font-bold';
      case 'incorrect':
        return 'bg-[#FF5A5A] border-[#FF5A5A] text-white font-bold';
      default:
        return 'bg-white border-[#D6EAF5] text-[#4B6780] hover:bg-[#EEF9FF] hover:border-[#80DFFF] hover:text-[#0F2940]';
    }
  };

  const activeItems =
    activePart === 'part1'
      ? part1Questions.map((q, idx) => ({
          id: q.id,
          number: idx + 1,
          status: getPart1Status(q),
        }))
      : activePart === 'part2'
      ? part2Questions.map((q, idx) => ({
          id: q.id,
          number: idx + 1,
          status: getPart2Status(q),
        }))
      : part3Questions.map((q, idx) => ({
          id: q.id,
          number: idx + 1,
          status: getPart3Status(q),
        }));

  return (
    <section
      aria-label="Danh sách câu hỏi trong phần"
      className="bg-white border border-[#D6EAF5] rounded-2xl px-4 sm:px-6 py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-xs font-extrabold tracking-wide text-[#4B6780] uppercase">
          DANH SÁCH CÂU HỎI TRONG PHẦN:
        </h2>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#4B6780]">
          {!isSubmitted ? (
            <>
              <div className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#FA9A33] shrink-0" />
                <span>Đã làm</span>
              </div>
              {activePart === 'part2' && (
                <div className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-[#FCEB92] border border-[#FA9A33] shrink-0" />
                  <span>Đang làm dở</span>
                </div>
              )}
              <div className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#FF5A5A] shrink-0" />
                <span>Đánh dấu</span>
              </div>
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#0F8A5F] shrink-0" />
                <span>Đúng hoàn toàn</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#FCEB92] border border-[#FA9A33] shrink-0" />
                <span>Đúng một phần</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#FF5A5A] shrink-0" />
                <span>Sai / Chưa làm</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Horizontal wrapped list of question numbers for the active part */}
      <div className="flex flex-wrap items-center gap-2">
        {activeItems.map((item) => {
          const isFlagged = Boolean(flaggedIds[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpTo(item.id)}
              title={`Chuyển đến Câu ${item.number}${isFlagged ? ' (Đã đánh dấu)' : ''}`}
              className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border text-xs sm:text-sm tabular-nums font-semibold transition-colors flex items-center justify-center ${styleByStatus(
                item.status,
                isFlagged
              )}`}
            >
              {item.number}
              {isFlagged && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FF5A5A] ring-2 ring-white"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
