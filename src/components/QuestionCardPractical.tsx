import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Eye,
  EyeOff,
  Flag,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { PracticalQuestion, PracticalQuestionResult } from '../types/exam';
import { evaluatePracticalQuestion, formatScoreVi } from '../utils/grading';

interface QuestionCardPracticalProps {
  question: PracticalQuestion;
  displayIndex: number;
  value: string;
  isSubmitted: boolean;
  isFlagged: boolean;
  result?: PracticalQuestionResult;
  onChange: (questionId: string, code: string) => void;
  onToggleFlag: (questionId: string) => void;
}

function buildPreviewDoc(question: PracticalQuestion, userCode: string): string {
  const safeCode = userCode.trim();
  const baseStyles = `
    <style>
      body {
        font-family: system-ui, -apple-system, sans-serif;
        padding: 12px;
        margin: 0;
        color: #0f2940;
        font-size: 14px;
        line-height: 1.5;
      }
      img[src="logo.png"] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 72px;
        background: #eef9ff;
        border: 1px dashed #0369a1;
        color: #0369a1;
        font-size: 12px;
        padding: 8px;
        box-sizing: border-box;
      }
      audio {
        max-width: 100%;
        margin-top: 6px;
      }
    </style>
  `;

  if (question.codeType === 'css') {
    const hasStyleTag = /<style[\s>]/i.test(safeCode);
    const wrappedStyle = hasStyleTag ? safeCode : `<style>${safeCode}</style>`;
    return `<!doctype html><html lang="vi"><head><meta charset="utf-8">${baseStyles}${wrappedStyle}</head><body>${
      question.previewBaseHtml || ''
    }</body></html>`;
  }

  return `<!doctype html><html lang="vi"><head><meta charset="utf-8">${baseStyles}</head><body>${safeCode}</body></html>`;
}

export const QuestionCardPractical: React.FC<QuestionCardPracticalProps> = ({
  question,
  displayIndex,
  value,
  isSubmitted,
  isFlagged,
  result,
  onChange,
  onToggleFlag,
}) => {
  const [showPreview, setShowPreview] = useState(false);
  const [showModelPreview, setShowModelPreview] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [manualCheck, setManualCheck] = useState<{
    result: PracticalQuestionResult;
    checkedCode: string;
    wasEmpty: boolean;
  } | null>(null);

  const prevSubmittedRef = useRef(isSubmitted);

  // Reset local interactive panels only when retrying after submission
  useEffect(() => {
    if (prevSubmittedRef.current && !isSubmitted) {
      setManualCheck(null);
      setShowSolution(false);
      setShowPreview(false);
      setShowModelPreview(false);
    }
    prevSubmittedRef.current = isSubmitted;
  }, [isSubmitted]);

  const previewDoc = useMemo(
    () => buildPreviewDoc(question, value),
    [question, value]
  );

  const modelPreviewDoc = useMemo(
    () => buildPreviewDoc(question, question.modelSolution),
    [question]
  );

  const handleCheckCode = () => {
    const evalResult = evaluatePracticalQuestion(question, value, 0.5);
    setManualCheck({
      result: evalResult,
      checkedCode: value,
      wasEmpty: value.trim().length === 0,
    });
  };

  const handleInsertSnippet = (snippet: string) => {
    if (isSubmitted) return;
    const nextValue = value ? `${value}\n${snippet}` : snippet;
    onChange(question.id, nextValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${value.substring(0, start)}  ${value.substring(end)}`;
      onChange(question.id, next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const isCheckStale =
    manualCheck !== null && manualCheck.checkedCode !== value;

  return (
    <article
      id={`anchor-${question.id}`}
      className="scroll-mt-28 bg-white border border-[#D6EAF5] rounded-2xl p-5 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4B6780]">
          <span className="px-2.5 py-1 rounded-lg bg-[#FFF4E6] border border-[#FA9A33]/50 font-extrabold text-[#C25E00] tabular-nums">
            Câu {displayIndex} (Thực hành {question.codeType.toUpperCase()})
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {isSubmitted && result && (
            <div className="text-xs sm:text-sm font-bold tabular-nums">
              <span
                className={
                  result.passedCount === result.totalChecks
                    ? 'text-[#0F8A5F]'
                    : result.passedCount > 0
                    ? 'text-[#B45309]'
                    : 'text-[#C81E1E]'
                }
              >
                Đạt {result.passedCount}/{result.totalChecks} tiêu chí ·{' '}
                {formatScoreVi(result.score)}/{formatScoreVi(result.maxScore)} điểm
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

      {/* Prompt & Requirements */}
      <h3 className="text-sm sm:text-base font-bold text-[#0F2940]">
        {question.title}
      </h3>
      <p className="mt-1.5 text-sm sm:text-[15px] text-[#223C54] leading-relaxed">
        {question.prompt}
      </p>
      <ul className="mt-2.5 space-y-1 text-sm text-[#223C54] list-disc pl-5">
        {question.requirements.map((req, idx) => (
          <li key={idx}>{req}</li>
        ))}
      </ul>

      {/* Quick Insert Snippets while editing */}
      {!isSubmitted && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-[#4B6780] mr-1">Chèn nhanh thẻ:</span>
          {question.quickSnippets.map((snippet) => (
            <button
              key={snippet}
              type="button"
              onClick={() => handleInsertSnippet(snippet)}
              className="px-2.5 py-1 rounded-md bg-[#F6FBFE] hover:bg-[#EEF9FF] border border-[#D6EAF5] font-mono text-xs text-[#0369A1] transition-colors"
            >
              {snippet}
            </button>
          ))}
        </div>
      )}

      {/* Code Editor & Preview Toggle */}
      <div className="mt-3">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor={`editor-${question.id}`}
            className="text-xs font-semibold text-[#4B6780] inline-flex items-center gap-1.5"
          >
            <Code2 className="w-3.5 h-3.5 text-[#C25E00]" />
            <span>Bài làm của em ({question.codeType.toUpperCase()})</span>
          </label>
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="text-xs font-semibold text-[#0369A1] hover:text-[#0F2940] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            {showPreview ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ẩn xem trước</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Xem trước kết quả</span>
              </>
            )}
          </button>
        </div>

        <textarea
          id={`editor-${question.id}`}
          value={value}
          disabled={isSubmitted}
          onChange={(e) => onChange(question.id, e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          rows={7}
          placeholder={question.placeholder}
          className="w-full p-4 rounded-xl bg-[#0F2940] text-[#E6F7FF] placeholder:text-[#6B8CA6] font-mono text-xs sm:text-sm leading-relaxed border border-[#1E3F5C] focus:border-[#80DFFF] disabled:opacity-90 resize-y"
        />

        {/* Practice Action Buttons: Kiểm tra & Xem lời giải */}
        {!isSubmitted && (
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCheckCode}
              className="h-10 px-4 rounded-xl bg-[#80DFFF] hover:bg-[#5FD5FF] text-[#0F2940] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Kiểm tra</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSolution((prev) => !prev)}
              aria-expanded={showSolution}
              className={`h-10 px-4 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                showSolution
                  ? 'bg-[#FCEB92] border-[#FA9A33] text-[#0F2940]'
                  : 'bg-[#FFFBE6] hover:bg-[#FCEB92] border-[#FCEB92] text-[#854D0E]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{showSolution ? 'Ẩn lời giải' : 'Xem lời giải'}</span>
            </button>
          </div>
        )}

        {showPreview && (
          <div className="mt-3 rounded-xl border border-[#D6EAF5] overflow-hidden bg-white">
            <div className="px-3.5 py-2 bg-[#EEF9FF] border-b border-[#D6EAF5] text-xs font-semibold text-[#0369A1]">
              Kết quả hiển thị từ mã của em
            </div>
            {value.trim() ? (
              <iframe
                title={`Xem trước bài làm Câu ${displayIndex}`}
                sandbox=""
                srcDoc={previewDoc}
                className="w-full h-44 bg-white"
              />
            ) : (
              <div className="p-6 text-center text-xs text-[#4B6780]">
                Nhập mã {question.codeType.toUpperCase()} ở ô trên để xem trước kết quả hiển thị.
              </div>
            )}
          </div>
        )}

        {/* Interactive Self-Check Panel (before submission) */}
        {!isSubmitted && manualCheck && (
          <div className="mt-4 p-4 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                {manualCheck.wasEmpty ? (
                  <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Em chưa nhập mã bài làm. Hãy viết mã ở ô trên rồi nhấn Kiểm tra.
                  </span>
                ) : manualCheck.result.passedCount ===
                  manualCheck.result.totalChecks ? (
                  <span className="inline-flex items-center gap-1.5 text-[#0F8A5F]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Chính xác! Bài làm đã đạt đủ {manualCheck.result.passedCount}/
                    {manualCheck.result.totalChecks} tiêu chí.
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#C25E00]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Đã đạt {manualCheck.result.passedCount}/
                    {manualCheck.result.totalChecks} tiêu chí — kiểm tra các mục chưa đạt bên dưới:
                  </span>
                )}
              </div>

              {isCheckStale && (
                <span className="text-xs text-[#0369A1] font-medium">
                  Em vừa sửa mã · Nhấn “Kiểm tra” để cập nhật
                </span>
              )}
            </div>

            {!manualCheck.wasEmpty && (
              <ul className="space-y-2">
                {manualCheck.result.checkResults.map((chk) => (
                  <li
                    key={chk.id}
                    className="flex items-start gap-2 text-xs sm:text-sm"
                  >
                    {chk.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F8A5F] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                    )}
                    <span
                      className={
                        chk.passed ? 'text-[#0F2940]' : 'text-[#4B6780]'
                      }
                    >
                      <strong
                        className={
                          chk.passed ? 'text-[#0F8A5F]' : 'text-[#C81E1E]'
                        }
                      >
                        {chk.passed ? 'Đạt:' : 'Chưa đạt:'}
                      </strong>{' '}
                      {chk.label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Toggleable Model Solution Panel (before submission) */}
        {!isSubmitted && showSolution && (
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#80DFFF] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#EEF9FF] border-b border-[#80DFFF]/60 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#0369A1]">
                  Lời giải mẫu theo đề cương
                </span>
                <button
                  type="button"
                  onClick={() => setShowModelPreview((prev) => !prev)}
                  className="text-xs font-semibold text-[#0369A1] hover:text-[#0F2940] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  {showModelPreview ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Ẩn minh họa mẫu</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Xem minh họa mẫu</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-[#0F2940] text-[#E6F7FF] font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                <code>{question.modelSolution}</code>
              </pre>
              {showModelPreview && (
                <iframe
                  title={`Minh họa lời giải mẫu Câu ${displayIndex}`}
                  sandbox=""
                  srcDoc={modelPreviewDoc}
                  className="w-full h-40 bg-white border-t border-[#D6EAF5]"
                />
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFFBE6] border border-[#FCEB92] text-xs sm:text-sm text-[#0F2940]">
              <div className="flex items-center gap-2 font-bold text-[#854D0E] mb-1">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>Giải thích lời giải</span>
              </div>
              <p className="text-[#223C54] leading-relaxed">
                {question.explanation}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Post-submission Grading Checklist, Model Solution & Detailed Explanation */}
      {isSubmitted && result && (
        <div className="mt-5 space-y-4">
          {/* Auto-grading Criteria */}
          <div className="p-4 rounded-xl bg-[#F6FBFE] border border-[#D6EAF5]">
            <p className="text-xs sm:text-sm font-bold text-[#0F2940] mb-2.5">
              Kết quả chấm tự động theo yêu cầu đề bài:
            </p>
            <ul className="space-y-2">
              {result.checkResults.map((chk) => (
                <li
                  key={chk.id}
                  className="flex items-start gap-2 text-xs sm:text-sm"
                >
                  {chk.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#0F8A5F] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                  )}
                  <span
                    className={
                      chk.passed ? 'text-[#0F2940]' : 'text-[#4B6780]'
                    }
                  >
                    <strong
                      className={
                        chk.passed ? 'text-[#0F8A5F]' : 'text-[#C81E1E]'
                      }
                    >
                      {chk.passed ? 'Đạt:' : 'Chưa đạt:'}
                    </strong>{' '}
                    {chk.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Model Solution */}
          <div className="rounded-xl border border-[#80DFFF] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#EEF9FF] border-b border-[#80DFFF]/60 flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-[#0369A1]">
                Lời giải mẫu chuẩn theo đề cương
              </span>
              <button
                type="button"
                onClick={() => setShowModelPreview((prev) => !prev)}
                className="text-xs font-semibold text-[#0369A1] hover:text-[#0F2940] inline-flex items-center gap-1 whitespace-nowrap"
              >
                {showModelPreview ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Ẩn minh họa mẫu</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Xem minh họa mẫu</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-[#0F2940] text-[#E6F7FF] font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
              <code>{question.modelSolution}</code>
            </pre>
            {showModelPreview && (
              <iframe
                title={`Minh họa lời giải mẫu Câu ${displayIndex}`}
                sandbox=""
                srcDoc={modelPreviewDoc}
                className="w-full h-40 bg-white border-t border-[#D6EAF5]"
              />
            )}
          </div>

          {/* Detailed Explanation */}
          <div className="p-4 rounded-xl bg-[#FFFBE6] border border-[#FCEB92] text-sm text-[#0F2940]">
            <div className="flex items-center gap-2 font-bold text-[#854D0E] mb-1.5">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>Giải thích chi tiết</span>
            </div>
            <p className="text-[#223C54] leading-relaxed">
              {question.explanation}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};
