import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Target,
  UserRound,
} from 'lucide-react';
import { GradingSummary, ReviewFilter, StudentInfo } from '../types/exam';
import { formatDuration, formatScoreVi } from '../utils/grading';

interface ResultSummaryProps {
  student: StudentInfo;
  elapsedSeconds: number;
  grading: GradingSummary;
  reviewFilter: ReviewFilter;
  onChangeReviewFilter: (filter: ReviewFilter) => void;
  onRetry: () => void;
  onChangeStudent: () => void;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  student,
  elapsedSeconds,
  grading,
  reviewFilter,
  onChangeReviewFilter,
  onRetry,
  onChangeStudent,
}) => {
  const scoreColorClass =
    grading.totalScore >= 8.0
      ? 'text-[#0F8A5F]'
      : grading.totalScore >= 5.0
      ? 'text-[#C25E00]'
      : 'text-[#C81E1E]';

  return (
    <section
      aria-label="Kết quả bài ôn tập"
      className="bg-white border border-[#D6EAF5] rounded-2xl overflow-hidden mb-6"
    >
      {/* Top highlight band in Sky Blue tint */}
      <div className="p-6 sm:p-8 bg-[#EEF9FF] border-b border-[#D6EAF5]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1]">
              Phiếu kết quả ôn tập HK1 · Tin học 12
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2940]">
              {student.fullName} · Lớp {student.className}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#4B6780]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4 text-[#0369A1]" />
                Thời gian làm bài: {formatDuration(elapsedSeconds)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2940]">
                <Award className="w-4 h-4 text-[#C25E00]" />
                Xếp loại: {grading.rankLabel}
              </span>
            </div>
          </div>

          <div className="bg-white border border-[#80DFFF] rounded-2xl px-6 py-4 text-left md:text-right shrink-0">
            <div className="text-xs font-semibold text-[#4B6780]">
              Tổng điểm đạt được
            </div>
            <div
              className={`text-3xl sm:text-4xl font-extrabold tabular-nums mt-0.5 ${scoreColorClass}`}
            >
              {formatScoreVi(grading.totalScore)}
              <span className="text-lg font-bold text-[#4B6780]"> / 10</span>
            </div>
          </div>
        </div>

        {/* 3-part Score Breakdown */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-white border border-[#D6EAF5]">
            <div className="text-xs font-semibold text-[#0369A1]">
              Phần I · Trắc nghiệm
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2 tabular-nums">
              <span className="text-lg font-extrabold text-[#0F2940]">
                {formatScoreVi(grading.part1Score)} / {formatScoreVi(grading.part1Max)}đ
              </span>
              <span className="text-xs text-[#4B6780]">
                {grading.part1Correct}/{grading.part1Total} câu đúng
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#FCEB92]">
            <div className="text-xs font-semibold text-[#854D0E]">
              Phần II · Đúng – Sai
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2 tabular-nums">
              <span className="text-lg font-extrabold text-[#0F2940]">
                {formatScoreVi(grading.part2Score)} / {formatScoreVi(grading.part2Max)}đ
              </span>
              <span className="text-xs text-[#4B6780]">
                {grading.part2CorrectStatements}/{grading.part2TotalStatements} ý đúng
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#FA9A33]/50">
            <div className="text-xs font-semibold text-[#C25E00]">
              Phần III · Thực hành
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2 tabular-nums">
              <span className="text-lg font-extrabold text-[#0F2940]">
                {formatScoreVi(grading.part3Score)} / {formatScoreVi(grading.part3Max)}đ
              </span>
              <span className="text-xs text-[#4B6780]">
                {grading.part3PassedCount}/{grading.part3Total} bài đạt tối đa
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Feedback ("Nhận xét") */}
      <div className="p-6 sm:p-8 space-y-5">
        <div className="p-4 sm:p-5 rounded-xl bg-[#FFFBE6] border border-[#FCEB92]">
          <div className="text-xs font-bold text-[#854D0E] mb-1">
            Nhận xét kết quả làm bài
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0F2940]">
            {grading.feedbackTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[#223C54] leading-relaxed">
            {grading.feedbackSummary}
          </p>

          {(grading.strengths.length > 0 || grading.weakTopics.length > 0) && (
            <div className="mt-4 pt-4 border-t border-[#FCEB92] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              {grading.strengths.length > 0 && (
                <div>
                  <div className="font-bold text-[#0F8A5F] inline-flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Chủ đề em làm tốt</span>
                  </div>
                  <ul className="list-disc pl-5 text-[#223C54] space-y-0.5">
                    {grading.strengths.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {grading.weakTopics.length > 0 && (
                <div>
                  <div className="font-bold text-[#C81E1E] inline-flex items-center gap-1.5 mb-1">
                    <Target className="w-4 h-4" />
                    <span>Chủ đề cần ôn kỹ hơn</span>
                  </div>
                  <ul className="list-disc pl-5 text-[#223C54] space-y-0.5">
                    {grading.weakTopics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Controls: Review Filter + Retry + Switch Student */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5] w-fit">
            {[
              { id: 'all' as const, label: 'Xem tất cả' },
              { id: 'incorrect' as const, label: 'Câu sai / Chưa đạt' },
              { id: 'correct' as const, label: 'Câu đúng' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeReviewFilter(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  reviewFilter === item.id
                    ? 'bg-white text-[#0F2940] shadow-xs'
                    : 'text-[#4B6780] hover:text-[#0F2940]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onChangeStudent}
              className="h-10 px-4 rounded-xl border border-[#D6EAF5] bg-white hover:bg-[#F6FBFE] text-xs sm:text-sm font-semibold text-[#0F2940] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <UserRound className="w-4 h-4 text-[#0369A1]" />
              <span>Đổi học sinh</span>
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="h-10 px-5 rounded-xl bg-[#FA9A33] hover:bg-[#E0841F] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
