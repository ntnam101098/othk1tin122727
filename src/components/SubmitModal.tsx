import React from 'react';
import { AlertCircle, CheckCircle2, Send, X } from 'lucide-react';

interface SubmitModalProps {
  isOpen: boolean;
  answeredCount: number;
  totalQuestions: number;
  part1Unanswered: number;
  part2Unanswered: number;
  part3Unanswered: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({
  isOpen,
  answeredCount,
  totalQuestions,
  part1Unanswered,
  part2Unanswered,
  part3Unanswered,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const remaining = totalQuestions - answeredCount;
  const allDone = remaining === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2940]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-[#D6EAF5] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  allDone
                    ? 'bg-[#ECFDF5] text-[#0F8A5F]'
                    : 'bg-[#FFF4E6] text-[#C25E00]'
                }`}
              >
                {allDone ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <AlertCircle className="w-5 h-5" />
                )}
              </div>
              <div>
                <h2
                  id="submit-modal-title"
                  className="text-lg font-extrabold text-[#0F2940]"
                >
                  Xác nhận nộp bài
                </h2>
                <p className="text-xs text-[#4B6780] tabular-nums">
                  Đã hoàn thành {answeredCount}/{totalQuestions} câu hỏi
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Đóng hộp thoại"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4B6780] hover:bg-[#F6FBFE]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 text-sm text-[#223C54] leading-relaxed">
            {allDone ? (
              <p>
                Em đã hoàn thành toàn bộ các phần của bài ôn tập. Nhấn{' '}
                <strong>Nộp bài ngay</strong> để xem điểm số, đáp án và lời giải chi tiết.
              </p>
            ) : (
              <div className="space-y-2.5">
                <p>
                  Hiện vẫn còn <strong className="text-[#C81E1E]">{remaining} câu</strong> chưa
                  làm hoặc làm chưa đủ ý:
                </p>
                <div className="p-3 rounded-xl bg-[#FFFBE6] border border-[#FCEB92] text-xs sm:text-sm space-y-1 text-[#0F2940] tabular-nums">
                  <div>· Phần I (Trắc nghiệm): còn {part1Unanswered} câu chưa chọn</div>
                  <div>· Phần II (Đúng – Sai): còn {part2Unanswered} câu chưa đủ 4 ý</div>
                  <div>· Phần III (Thực hành): còn {part3Unanswered} bài chưa viết mã</div>
                </div>
                <p className="text-xs text-[#4B6780]">
                  Em vẫn có thể nộp bài ngay bây giờ để xem đáp án và giải thích chi tiết.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="h-10 px-4 rounded-xl border border-[#D6EAF5] bg-white hover:bg-[#F6FBFE] text-sm font-semibold text-[#0F2940] transition-colors whitespace-nowrap"
            >
              Tiếp tục làm bài
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="h-10 px-5 rounded-xl bg-[#FF5A5A] hover:bg-[#E54545] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nộp bài ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
