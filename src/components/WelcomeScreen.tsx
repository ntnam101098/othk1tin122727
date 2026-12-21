import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Code2,
  ListChecks,
  Shuffle,
  User,
  Users,
} from 'lucide-react';
import { StudentInfo } from '../types/exam';

interface WelcomeScreenProps {
  initialStudent: StudentInfo;
  onStart: (student: StudentInfo, shuffleOnStart: boolean) => void;
  onOpenSyllabus: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialStudent,
  onStart,
  onOpenSyllabus,
}) => {
  const [fullName, setFullName] = useState(initialStudent.fullName);
  const [className, setClassName] = useState(initialStudent.className);
  const [shuffleOnStart, setShuffleOnStart] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanClass = className.trim();
    if (!cleanName) {
      setError('Vui lòng nhập họ và tên học sinh trước khi bắt đầu.');
      return;
    }
    if (!cleanClass) {
      setError('Vui lòng nhập lớp của em (ví dụ: 12A1).');
      return;
    }
    setError('');
    onStart({ fullName: cleanName, className: cleanClass }, shuffleOnStart);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FBFE]">
      {/* Signature 4-color theme strip */}
      <div className="grid grid-cols-4 h-1.5 w-full shrink-0" aria-hidden="true">
        <div className="bg-[#80DFFF]" />
        <div className="bg-[#FCEB92]" />
        <div className="bg-[#FA9A33]" />
        <div className="bg-[#FF5A5A]" />
      </div>

      {/* Minimal Top Bar */}
      <header className="w-full border-b border-[#D6EAF5] bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#0F2940] whitespace-nowrap truncate">
            ÔN TẬP KIỂM TRA HK1 - MÔN TIN HỌC 12
          </span>
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1] hover:text-[#0F2940] transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>Xem đề cương</span>
          </button>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="flex-1 flex items-center py-6 sm:py-10 px-4 sm:px-6 lg:px-10">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Course Overview & 3-Part Breakdown */}
          <section className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#D6EAF5] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-3">
                Năm học 2026 – 2027 · Chủ đề 1 – 4 · HTML &amp; CSS cơ bản
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F2940] leading-tight [text-wrap:balance]">
                Hệ thống ôn tập kiểm tra cuối học kỳ 1 môn Tin học 12
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#4B6780] leading-relaxed max-w-2xl">
                Luyện tập đầy đủ câu hỏi theo đề cương chính thức, hỗ trợ đảo thứ tự câu hỏi,
                chạy xem trước mã HTML/CSS trực tiếp và chấm điểm kèm lời giải chi tiết sau khi nộp bài.
              </p>

              {/* 3 Exam Parts Breakdown using the attached 4-color palette */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#EEF9FF] border border-[#80DFFF]/60">
                  <div className="w-10 h-10 rounded-lg bg-[#80DFFF] text-[#0F2940] flex items-center justify-center shrink-0">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-[#0F2940]">
                      Phần I. Câu hỏi trắc nghiệm nhiều lựa chọn
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B6780] mt-0.5 tabular-nums">
                      30 câu hỏi · 4,0 điểm · Kiến thức AI, Mạng máy tính, HTML &amp; CSS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FFFBE6] border border-[#FCEB92]">
                  <div className="w-10 h-10 rounded-lg bg-[#FCEB92] text-[#0F2940] flex items-center justify-center shrink-0">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-[#0F2940]">
                      Phần II. Câu hỏi trắc nghiệm Đúng – Sai
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B6780] mt-0.5 tabular-nums">
                      6 câu hỏi (24 ý nhận định) · 3,0 điểm · Mức độ Nhận biết, Thông hiểu, Vận dụng
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FFF4E6] border border-[#FA9A33]/40">
                  <div className="w-10 h-10 rounded-lg bg-[#FA9A33] text-white flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-[#0F2940]">
                      Phần III. Câu hỏi và bài tập thực hành
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B6780] mt-0.5 tabular-nums">
                      6 bài viết mã HTML &amp; CSS · 3,0 điểm · Có xem trước kết quả và chấm tiêu chí tự động
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6F2F8] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#4B6780]">
              <span>Tổng cộng: 42 câu hỏi · Thang điểm 10,0</span>
              <button
                type="button"
                onClick={onOpenSyllabus}
                className="font-semibold text-[#0369A1] hover:underline whitespace-nowrap"
              >
                Mở ma trận kiến thức đề cương
              </button>
            </div>
          </section>

          {/* Right Column: Student Info Entry Form */}
          <section className="lg:col-span-5 flex flex-col justify-center bg-white border border-[#D6EAF5] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#C25E00] mb-1.5">
                Thông tin thí sinh
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2940]">
                Nhập thông tin để bắt đầu
              </h2>
              <p className="text-sm text-[#4B6780] mt-1.5">
                Điền họ tên và lớp của em để hiển thị trên phiếu kết quả sau khi hoàn thành bài ôn tập.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="student-fullname"
                  className="block text-sm font-semibold text-[#0F2940] mb-1.5"
                >
                  Họ và tên học sinh
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#4B6780] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="student-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    autoComplete="name"
                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-[#C6E2F0] bg-[#FBFDFF] text-[#0F2940] placeholder:text-[#86A0B5] text-sm sm:text-base focus:border-[#0369A1] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="student-class"
                  className="block text-sm font-semibold text-[#0F2940] mb-1.5"
                >
                  Lớp
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#4B6780] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="student-class"
                    type="text"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ví dụ: 12A1"
                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-[#C6E2F0] bg-[#FBFDFF] text-[#0F2940] placeholder:text-[#86A0B5] text-sm sm:text-base focus:border-[#0369A1] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5] cursor-pointer hover:bg-[#EEF9FF] transition-colors">
                <input
                  type="checkbox"
                  checked={shuffleOnStart}
                  onChange={(e) => setShuffleOnStart(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded accent-[#FA9A33] cursor-pointer"
                />
                <div className="text-sm">
                  <span className="font-semibold text-[#0F2940] inline-flex items-center gap-1.5">
                    <Shuffle className="w-3.5 h-3.5 text-[#C25E00]" />
                    Đảo câu hỏi ngay khi bắt đầu
                  </span>
                  <p className="text-xs text-[#4B6780] mt-0.5">
                    Trộn ngẫu nhiên thứ tự câu hỏi và các phương án A, B, C, D (em vẫn có thể đảo lại trong lúc làm bài).
                  </p>
                </div>
              </label>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FFF0F0] border border-[#FF5A5A]/50 text-xs sm:text-sm font-medium text-[#C81E1E]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full h-12 px-6 rounded-xl bg-[#FF5A5A] hover:bg-[#E54545] active:scale-[0.99] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all shadow-sm whitespace-nowrap"
              >
                <span>Bắt đầu làm bài</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};
