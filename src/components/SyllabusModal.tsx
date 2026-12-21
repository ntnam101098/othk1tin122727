import React from 'react';
import { X } from 'lucide-react';
import { SYLLABUS_ROWS } from '../data/examData';

interface SyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2940]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] flex flex-col bg-white rounded-2xl border border-[#D6EAF5] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-4 h-1.5 w-full shrink-0" aria-hidden="true">
          <div className="bg-[#80DFFF]" />
          <div className="bg-[#FCEB92]" />
          <div className="bg-[#FA9A33]" />
          <div className="bg-[#FF5A5A]" />
        </div>

        <div className="px-6 py-4 border-b border-[#D6EAF5] flex items-center justify-between gap-4">
          <div>
            <h2
              id="syllabus-modal-title"
              className="text-base sm:text-lg font-extrabold text-[#0F2940]"
            >
              ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KỲ 1 – MÔN TIN HỌC 12
            </h2>
            <p className="text-xs sm:text-sm text-[#4B6780]">
              Năm học 2026 – 2027 · Ma trận kiến thức trọng tâm
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng đề cương"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4B6780] hover:text-[#0F2940] hover:bg-[#EEF9FF] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto p-4 sm:p-6">
          <div className="overflow-x-auto border border-[#D6EAF5] rounded-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#EEF9FF] text-[#0F2940]">
                  <th className="p-3.5 font-bold border-b border-r border-[#D6EAF5] w-48">
                    Chủ đề / Bài học
                  </th>
                  <th className="p-3.5 font-bold border-b border-r border-[#D6EAF5]">
                    Mức độ Nhận biết
                  </th>
                  <th className="p-3.5 font-bold border-b border-r border-[#D6EAF5]">
                    Mức độ Thông hiểu
                  </th>
                  <th className="p-3.5 font-bold border-b border-[#D6EAF5]">
                    Mức độ Vận dụng
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6EAF5] align-top">
                {SYLLABUS_ROWS.map((row) => (
                  <tr key={row.topic} className="hover:bg-[#FBFDFF]">
                    <td className="p-3.5 font-bold text-[#0F2940] border-r border-[#D6EAF5] bg-[#FAFDFF]">
                      {row.topic}
                    </td>
                    <td className="p-3.5 text-[#223C54] border-r border-[#D6EAF5]">
                      <ul className="list-disc pl-4 space-y-1.5">
                        {row.remember.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3.5 text-[#223C54] border-r border-[#D6EAF5]">
                      <ul className="list-disc pl-4 space-y-1.5">
                        {row.understand.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3.5 text-[#223C54]">
                      <ul className="list-disc pl-4 space-y-1.5">
                        {row.apply.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-[#D6EAF5] bg-[#F6FBFE] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0F2940] hover:bg-[#193E5E] text-white text-sm font-semibold transition-colors"
          >
            Đóng lại
          </button>
        </div>
      </div>
    </div>
  );
};
