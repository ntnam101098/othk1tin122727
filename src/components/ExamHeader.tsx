import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SectionFilter, StudentInfo } from '../types/exam';
import { formatDuration } from '../utils/grading';

interface ExamHeaderProps {
  student: StudentInfo;
  elapsedSeconds: number;
  answeredCount: number;
  totalQuestions: number;
  isSubmitted: boolean;
  sectionFilter: SectionFilter;
  onChangeSection: (section: SectionFilter) => void;
  onRequestSubmit: () => void;
  onRetry: () => void;
  onOpenSyllabus: () => void;
  onBackToStart: () => void;
}

export const ExamHeader: React.FC<ExamHeaderProps> = ({
  student,
  elapsedSeconds,
  answeredCount,
  totalQuestions,
  isSubmitted,
  sectionFilter,
  onChangeSection,
  onRequestSubmit,
  onRetry,
  onOpenSyllabus,
  onBackToStart,
}) => {
  const tabs: { id: SectionFilter; label: string; shortLabel: string }[] = [
    {
      id: 'part1',
      label: 'Phần I: TN 4 Lựa chọn (30 câu)',
      shortLabel: 'Phần I (30)',
    },
    {
      id: 'part2',
      label: 'Phần II: Đúng / Sai (6 câu)',
      shortLabel: 'Phần II (6)',
    },
    {
      id: 'part3',
      label: 'Phần III: Bài tập thực hành (6 câu)',
      shortLabel: 'Phần III (6)',
    },
  ];

  return (
    <>
      {/* Signature 4-color palette ribbon */}
      <div className="grid grid-cols-4 h-1.5 w-full shrink-0" aria-hidden="true">
        <div className="bg-[#80DFFF]" />
        <div className="bg-[#FCEB92]" />
        <div className="bg-[#FA9A33]" />
        <div className="bg-[#FF5A5A]" />
      </div>

      {/* Full-width Top Brand Banner */}
      <div className="w-full bg-[#0F2940] text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FA9A33] text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-extrabold tracking-tight text-white truncate">
                ÔN TẬP KIỂM TRA HK1 - MÔN TIN HỌC 12
              </h1>
              <p className="text-xs text-[#A8C7DF] truncate">
                Năm học 2026 – 2027 · Đề cương Kiểm tra Cuối kì 1 (Bài 1 – Bài 14)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSyllabus}
            className="h-9 px-3.5 rounded-xl bg-[#1A3D5C] hover:bg-[#235078] border border-[#2D5E8A] text-xs sm:text-sm font-semibold text-[#E6F7FF] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4 text-[#80DFFF]" />
            <span>Xem đề cương</span>
          </button>
        </div>
      </div>

      {/* Sticky Full-Width Navigation & Control Bar */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-sm border-b border-[#D6EAF5]">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap xl:flex-nowrap items-center justify-between gap-3">
          {/* Zone 1: Back + Student Info + Overall Progress */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToStart}
              title="Quay lại màn hình nhập thông tin học sinh"
              aria-label="Quay lại màn hình nhập thông tin học sinh"
              className="w-9 h-9 rounded-xl border border-[#D6EAF5] bg-[#F6FBFE] hover:bg-[#EEF9FF] text-[#0F2940] flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-[#0F2940] truncate">
                  {student.fullName}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#EEF9FF] border border-[#80DFFF]/60 text-[11px] font-bold text-[#0369A1] whitespace-nowrap shrink-0">
                  {student.className}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#4B6780] tabular-nums truncate">
                Tiến độ chung:{' '}
                <strong className="text-[#C25E00]">
                  {answeredCount}/{totalQuestions} câu
                </strong>
              </p>
            </div>
          </div>

          {/* Zone 2: Center Part Tabs */}
          <nav
            role="tablist"
            aria-label="Chọn phần bài ôn tập"
            className="order-3 xl:order-2 w-full xl:w-auto flex items-center gap-1 p-1 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5] overflow-x-auto"
          >
            {tabs.map((tab) => {
              const active = sectionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onChangeSection(tab.id)}
                  className={`flex-1 xl:flex-none px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FA9A33] text-white shadow-xs'
                      : 'text-[#4B6780] hover:text-[#0F2940] hover:bg-white'
                  }`}
                >
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Timer & Primary Action */}
          <div className="order-2 xl:order-3 flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="h-9 px-3 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5] inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold tabular-nums text-[#0F2940]">
              <Clock className="w-3.5 h-3.5 text-[#0369A1]" />
              <span>{formatDuration(elapsedSeconds)}</span>
            </div>

            {!isSubmitted ? (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl bg-[#FF5A5A] hover:bg-[#E54545] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Nộp bài</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onRetry}
                className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl bg-[#FA9A33] hover:bg-[#E0841F] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
