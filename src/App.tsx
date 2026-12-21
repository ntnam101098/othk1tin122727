import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Send,
  Shuffle,
} from 'lucide-react';
import {
  PART1_QUESTIONS,
  PART2_QUESTIONS,
  PART3_QUESTIONS,
} from './data/examData';
import {
  ExamAnswers,
  GradingSummary,
  PracticalQuestion,
  ReviewFilter,
  SectionFilter,
  ShuffledMCQ,
  StudentInfo,
  TrueFalseQuestion,
} from './types/exam';
import {
  buildOrderedMCQ,
  buildShuffledMCQ,
  fisherYatesShuffle,
  gradeExam,
} from './utils/grading';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ExamHeader } from './components/ExamHeader';
import { QuestionCardMCQ } from './components/QuestionCardMCQ';
import { QuestionCardTF } from './components/QuestionCardTF';
import { QuestionCardPractical } from './components/QuestionCardPractical';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ResultSummary } from './components/ResultSummary';
import { SyllabusModal } from './components/SyllabusModal';
import { SubmitModal } from './components/SubmitModal';

const STORAGE_KEY = 'tinhoc12_hk1_student_info';

const EMPTY_ANSWERS: ExamAnswers = {
  part1: {},
  part2: {},
  part3: {},
};

function loadSavedStudent(): StudentInfo {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentInfo>;
      return {
        fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
        className: typeof parsed.className === 'string' ? parsed.className : '',
      };
    }
  } catch {
    // Ignore storage access failures in restricted iframes
  }
  return { fullName: '', className: '' };
}

export default function App() {
  const [student, setStudent] = useState<StudentInfo>(loadSavedStudent);
  const [started, setStarted] = useState(false);

  const [part1List, setPart1List] = useState<ShuffledMCQ[]>(() =>
    buildOrderedMCQ(PART1_QUESTIONS)
  );
  const [part2List, setPart2List] = useState<TrueFalseQuestion[]>(
    () => [...PART2_QUESTIONS]
  );
  const [part3List, setPart3List] = useState<PracticalQuestion[]>(
    () => [...PART3_QUESTIONS]
  );
  const [isShuffled, setIsShuffled] = useState(false);

  const [answers, setAnswers] = useState<ExamAnswers>(EMPTY_ANSWERS);
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('part1');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [grading, setGrading] = useState<GradingSummary | null>(null);

  const [syllabusOpen, setSyllabusOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Elapsed timer while actively taking the exam
  useEffect(() => {
    if (!started || isSubmitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, isSubmitted]);

  // Auto-dismiss toast banner
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const handleShuffleQuestions = useCallback(() => {
    setPart1List(buildShuffledMCQ(PART1_QUESTIONS));
    setPart2List(fisherYatesShuffle(PART2_QUESTIONS));
    setPart3List(fisherYatesShuffle(PART3_QUESTIONS));
    setIsShuffled(true);
    showToast('Đã đảo ngẫu nhiên thứ tự câu hỏi và các phương án A, B, C, D.');
  }, [showToast]);

  const handleStartExam = useCallback(
    (info: StudentInfo, shuffleOnStart: boolean) => {
      setStudent(info);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
      } catch {
        // Ignore storage write errors
      }

      if (shuffleOnStart) {
        setPart1List(buildShuffledMCQ(PART1_QUESTIONS));
        setPart2List(fisherYatesShuffle(PART2_QUESTIONS));
        setPart3List(fisherYatesShuffle(PART3_QUESTIONS));
        setIsShuffled(true);
      } else {
        setPart1List(buildOrderedMCQ(PART1_QUESTIONS));
        setPart2List([...PART2_QUESTIONS]);
        setPart3List([...PART3_QUESTIONS]);
        setIsShuffled(false);
      }

      setAnswers(EMPTY_ANSWERS);
      setFlaggedIds({});
      setElapsedSeconds(0);
      setIsSubmitted(false);
      setGrading(null);
      setSectionFilter('part1');
      setReviewFilter('all');
      setStarted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleSelectMCQ = useCallback(
    (questionId: string, originalOptionId: 'A' | 'B' | 'C' | 'D') => {
      if (isSubmitted) return;
      setAnswers((prev) => ({
        ...prev,
        part1: { ...prev.part1, [questionId]: originalOptionId },
      }));
    },
    [isSubmitted]
  );

  const handleSelectTF = useCallback(
    (questionId: string, key: 'a' | 'b' | 'c' | 'd', value: boolean) => {
      if (isSubmitted) return;
      setAnswers((prev) => ({
        ...prev,
        part2: {
          ...prev.part2,
          [questionId]: {
            ...(prev.part2[questionId] || {}),
            [key]: value,
          },
        },
      }));
    },
    [isSubmitted]
  );

  const handleChangePractical = useCallback(
    (questionId: string, code: string) => {
      if (isSubmitted) return;
      setAnswers((prev) => ({
        ...prev,
        part3: { ...prev.part3, [questionId]: code },
      }));
    },
    [isSubmitted]
  );

  const handleToggleFlag = useCallback((questionId: string) => {
    setFlaggedIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  }, []);

  const progressStats = useMemo(() => {
    const p1Answered = part1List.filter((q) => Boolean(answers.part1[q.id])).length;
    const p2Answered = part2List.filter((q) => {
      const m = answers.part2[q.id] || {};
      return Object.keys(m).length === 4;
    }).length;
    const p3Answered = part3List.filter(
      (q) => (answers.part3[q.id] || '').trim().length > 0
    ).length;

    const totalQuestions = part1List.length + part2List.length + part3List.length;
    const answeredCount = p1Answered + p2Answered + p3Answered;

    return {
      totalQuestions,
      answeredCount,
      p1Answered,
      p2Answered,
      p3Answered,
      part1Unanswered: part1List.length - p1Answered,
      part2Unanswered: part2List.length - p2Answered,
      part3Unanswered: part3List.length - p3Answered,
    };
  }, [answers, part1List, part2List, part3List]);

  const handleConfirmSubmit = useCallback(() => {
    const summary = gradeExam(part1List, part2List, part3List, answers);
    setGrading(summary);
    setIsSubmitted(true);
    setSubmitModalOpen(false);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, part1List, part2List, part3List]);

  const handleRetry = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setFlaggedIds({});
    setElapsedSeconds(0);
    setIsSubmitted(false);
    setGrading(null);
    setReviewFilter('all');
    setSectionFilter('part1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Đã làm mới bài ôn tập. Chúc em làm bài đạt kết quả cao!');
  }, [showToast]);

  const handleChangeStudent = useCallback(() => {
    setStarted(false);
    setIsSubmitted(false);
    setGrading(null);
    setAnswers(EMPTY_ANSWERS);
    setFlaggedIds({});
    setElapsedSeconds(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChangeSection = useCallback((section: SectionFilter) => {
    setSectionFilter(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpTo = useCallback(
    (questionId: string) => {
      if (isSubmitted && reviewFilter !== 'all') {
        setReviewFilter('all');
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(`anchor-${questionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    [isSubmitted, reviewFilter]
  );

  // Filtered questions in review mode
  const filteredPart1 = useMemo(() => {
    if (!isSubmitted || reviewFilter === 'all') return part1List;
    return part1List.filter((q) => {
      const ok = answers.part1[q.id] === q.correctOptionId;
      return reviewFilter === 'correct' ? ok : !ok;
    });
  }, [part1List, isSubmitted, reviewFilter, answers.part1]);

  const filteredPart2 = useMemo(() => {
    if (!isSubmitted || reviewFilter === 'all') return part2List;
    return part2List.filter((q) => {
      const map = answers.part2[q.id] || {};
      const ok = q.statements.every((s) => map[s.key] === s.isTrue);
      return reviewFilter === 'correct' ? ok : !ok;
    });
  }, [part2List, isSubmitted, reviewFilter, answers.part2]);

  const filteredPart3 = useMemo(() => {
    if (!isSubmitted || reviewFilter === 'all') return part3List;
    return part3List.filter((q) => {
      const detail = grading?.part3Details[q.id];
      const ok = detail ? detail.passedCount === detail.totalChecks : false;
      return reviewFilter === 'correct' ? ok : !ok;
    });
  }, [part3List, isSubmitted, reviewFilter, grading]);

  const activePartMeta = useMemo(() => {
    if (sectionFilter === 'part1') {
      return {
        title: 'PHẦN I: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN',
        subtitle:
          'Mỗi câu hỏi có 4 phương án A, B, C, D — học sinh chọn 01 phương án đúng nhất (30 câu · 4,0 điểm).',
        doneCount: progressStats.p1Answered,
        totalCount: part1List.length,
        bannerBg: 'bg-[#EEF9FF] border-[#80DFFF]/80',
        visibleCount: filteredPart1.length,
      };
    }
    if (sectionFilter === 'part2') {
      return {
        title: 'PHẦN II: CÂU HỎI TRẮC NGHIỆM ĐÚNG – SAI',
        subtitle:
          'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn Đúng hoặc Sai (6 câu · 24 ý · 3,0 điểm).',
        doneCount: progressStats.p2Answered,
        totalCount: part2List.length,
        bannerBg: 'bg-[#FFFBE6] border-[#FCEB92]',
        visibleCount: filteredPart2.length,
      };
    }
    return {
      title: 'PHẦN III: CÂU HỎI VÀ BÀI TẬP THỰC HÀNH',
      subtitle:
        'Viết mã HTML/CSS trực tiếp, bấm “Kiểm tra”, “Xem lời giải” hoặc “Xem trước kết quả” (6 bài · 3,0 điểm).',
      doneCount: progressStats.p3Answered,
      totalCount: part3List.length,
      bannerBg: 'bg-[#FFF4E6] border-[#FA9A33]/50',
      visibleCount: filteredPart3.length,
    };
  }, [
    sectionFilter,
    progressStats,
    part1List.length,
    part2List.length,
    part3List.length,
    filteredPart1.length,
    filteredPart2.length,
    filteredPart3.length,
  ]);

  if (!started) {
    return (
      <>
        <WelcomeScreen
          initialStudent={student}
          onStart={handleStartExam}
          onOpenSyllabus={() => setSyllabusOpen(true)}
        />
        <SyllabusModal
          isOpen={syllabusOpen}
          onClose={() => setSyllabusOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FBFE]">
      <ExamHeader
        student={student}
        elapsedSeconds={elapsedSeconds}
        answeredCount={progressStats.answeredCount}
        totalQuestions={progressStats.totalQuestions}
        isSubmitted={isSubmitted}
        sectionFilter={sectionFilter}
        onChangeSection={handleChangeSection}
        onRequestSubmit={() => setSubmitModalOpen(true)}
        onRetry={handleRetry}
        onOpenSyllabus={() => setSyllabusOpen(true)}
        onBackToStart={handleChangeStudent}
      />

      {/* Inline Toast Feedback */}
      {toastMessage && (
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-4">
          <div
            role="status"
            className="px-4 py-2.5 rounded-xl bg-[#EEF9FF] border border-[#80DFFF] text-xs sm:text-sm font-semibold text-[#0369A1] flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Full-Width Responsive Workspace */}
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-5 sm:py-6 space-y-5">
        {isSubmitted && grading && (
          <ResultSummary
            student={student}
            elapsedSeconds={elapsedSeconds}
            grading={grading}
            reviewFilter={reviewFilter}
            onChangeReviewFilter={setReviewFilter}
            onRetry={handleRetry}
            onChangeStudent={handleChangeStudent}
          />
        )}

        {/* Section Banner Card (Title + Subtitle on left; Shuffle + Counter on right) */}
        <section
          aria-labelledby="active-section-heading"
          className={`rounded-2xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${activePartMeta.bannerBg}`}
        >
          <div className="min-w-0">
            <h2
              id="active-section-heading"
              className="text-base sm:text-lg font-extrabold text-[#0F2940]"
            >
              {activePartMeta.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4B6780] mt-1">
              {activePartMeta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!isSubmitted && (
              <button
                type="button"
                onClick={handleShuffleQuestions}
                className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-xl bg-white hover:bg-[#FFF4E6] text-[#0F2940] hover:text-[#B45309] border border-[#D6EAF5] hover:border-[#FA9A33] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
                title="Đảo ngẫu nhiên thứ tự câu hỏi và các đáp án A, B, C, D"
              >
                <Shuffle className="w-4 h-4 text-[#FA9A33]" />
                <span>{isShuffled ? 'Đảo lại câu hỏi' : 'Đảo câu hỏi'}</span>
              </button>
            )}

            <div className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-xl bg-white border border-[#D6EAF5] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F2940] tabular-nums whitespace-nowrap shadow-xs">
              <span className="text-[#4B6780] font-semibold">Đã làm:</span>
              <span className="text-[#C25E00]">
                {activePartMeta.doneCount}/{activePartMeta.totalCount}
              </span>
            </div>
          </div>
        </section>

        {/* Top Horizontal Question Navigator (only shows questions of active part) */}
        <QuestionNavigator
          activePart={sectionFilter}
          part1Questions={part1List}
          part2Questions={part2List}
          part3Questions={part3List}
          answers={answers}
          flaggedIds={flaggedIds}
          isSubmitted={isSubmitted}
          grading={grading}
          onJumpTo={handleJumpTo}
        />

        {/* Active Part Questions List (Full Width) */}
        <div className="space-y-4">
          {activePartMeta.visibleCount === 0 && (
            <div className="bg-white border border-[#D6EAF5] rounded-2xl p-8 text-center">
              <p className="text-base font-bold text-[#0F2940]">
                Không có câu hỏi nào trong phần này thuộc bộ lọc hiện tại.
              </p>
              <p className="text-sm text-[#4B6780] mt-1">
                Em hãy chọn chế độ “Xem tất cả” hoặc chuyển sang phần khác để xem tiếp.
              </p>
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className="mt-4 h-10 px-5 rounded-xl bg-[#80DFFF] hover:bg-[#5FD5FF] text-[#0F2940] text-sm font-bold transition-colors"
              >
                Xem tất cả câu hỏi trong phần
              </button>
            </div>
          )}

          {sectionFilter === 'part1' &&
            filteredPart1.map((q) => {
              const displayIdx =
                part1List.findIndex((item) => item.id === q.id) + 1;
              return (
                <QuestionCardMCQ
                  key={q.id}
                  question={q}
                  displayIndex={displayIdx}
                  selectedOriginalId={answers.part1[q.id]}
                  isSubmitted={isSubmitted}
                  isFlagged={Boolean(flaggedIds[q.id])}
                  onSelect={handleSelectMCQ}
                  onToggleFlag={handleToggleFlag}
                />
              );
            })}

          {sectionFilter === 'part2' &&
            filteredPart2.map((q) => {
              const displayIdx =
                part2List.findIndex((item) => item.id === q.id) + 1;
              return (
                <QuestionCardTF
                  key={q.id}
                  question={q}
                  displayIndex={displayIdx}
                  selectedMap={answers.part2[q.id] || {}}
                  isSubmitted={isSubmitted}
                  isFlagged={Boolean(flaggedIds[q.id])}
                  onSelect={handleSelectTF}
                  onToggleFlag={handleToggleFlag}
                />
              );
            })}

          {sectionFilter === 'part3' &&
            filteredPart3.map((q) => {
              const displayIdx =
                part3List.findIndex((item) => item.id === q.id) + 1;
              return (
                <QuestionCardPractical
                  key={q.id}
                  question={q}
                  displayIndex={displayIdx}
                  value={answers.part3[q.id] || ''}
                  isSubmitted={isSubmitted}
                  isFlagged={Boolean(flaggedIds[q.id])}
                  result={grading?.part3Details[q.id]}
                  onChange={handleChangePractical}
                  onToggleFlag={handleToggleFlag}
                />
              );
            })}
        </div>

        {/* Bottom Part Navigation & Action Bar */}
        <div className="bg-white border border-[#D6EAF5] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {sectionFilter !== 'part1' && (
              <button
                type="button"
                onClick={() =>
                  handleChangeSection(
                    sectionFilter === 'part3' ? 'part2' : 'part1'
                  )
                }
                className="h-10 px-4 rounded-xl border border-[#D6EAF5] bg-[#F6FBFE] hover:bg-[#EEF9FF] text-xs sm:text-sm font-bold text-[#0F2940] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {sectionFilter === 'part3'
                    ? 'Quay lại Phần II'
                    : 'Quay lại Phần I'}
                </span>
              </button>
            )}

            {sectionFilter !== 'part3' && (
              <button
                type="button"
                onClick={() =>
                  handleChangeSection(
                    sectionFilter === 'part1' ? 'part2' : 'part3'
                  )
                }
                className="h-10 px-4 rounded-xl border border-[#80DFFF] bg-[#EEF9FF] hover:bg-[#80DFFF]/40 text-xs sm:text-sm font-bold text-[#0369A1] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>
                  {sectionFilter === 'part1'
                    ? 'Chuyển sang Phần II · Đúng – Sai'
                    : 'Chuyển sang Phần III · Thực hành'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
            <span className="text-xs sm:text-sm text-[#4B6780] tabular-nums">
              Tổng tiến độ:{' '}
              <strong className="text-[#0F2940]">
                {progressStats.answeredCount}/{progressStats.totalQuestions} câu
              </strong>
            </span>

            {!isSubmitted ? (
              <button
                type="button"
                onClick={() => setSubmitModalOpen(true)}
                className="h-10 sm:h-11 px-5 sm:px-6 rounded-xl bg-[#FF5A5A] hover:bg-[#E54545] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Nộp bài</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="h-10 sm:h-11 px-5 sm:px-6 rounded-xl bg-[#FA9A33] hover:bg-[#E0841F] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-[#D6EAF5] bg-white mt-6">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6780]">
          <span>ÔN TẬP KIỂM TRA HK1 - MÔN TIN HỌC 12</span>
          <span>Đề cương ôn tập năm học 2026 – 2027</span>
        </div>
      </footer>

      <SyllabusModal
        isOpen={syllabusOpen}
        onClose={() => setSyllabusOpen(false)}
      />

      <SubmitModal
        isOpen={submitModalOpen}
        answeredCount={progressStats.answeredCount}
        totalQuestions={progressStats.totalQuestions}
        part1Unanswered={progressStats.part1Unanswered}
        part2Unanswered={progressStats.part2Unanswered}
        part3Unanswered={progressStats.part3Unanswered}
        onCancel={() => setSubmitModalOpen(false)}
        onConfirm={handleConfirmSubmit}
      />
    </div>
  );
}
