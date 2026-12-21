export type SectionFilter = 'part1' | 'part2' | 'part3';
export type ReviewFilter = 'all' | 'correct' | 'incorrect';

export interface StudentInfo {
  fullName: string;
  className: string;
}

export interface MCQOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface MCQQuestion {
  id: string;
  originalNumber: number;
  topic: string;
  prompt: string;
  codeSnippet?: string;
  promptAfterCode?: string;
  options: MCQOption[];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface TrueFalseStatement {
  key: 'a' | 'b' | 'c' | 'd';
  text: string;
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  originalNumber: number;
  topic: string;
  context: string;
  codeSnippet?: string;
  statements: TrueFalseStatement[];
}

export interface PracticalCheckRule {
  id: string;
  label: string;
  test: (code: string) => boolean;
}

export interface PracticalQuestion {
  id: string;
  originalNumber: number;
  topic: string;
  title: string;
  prompt: string;
  requirements: string[];
  codeType: 'html' | 'css';
  placeholder: string;
  quickSnippets: string[];
  modelSolution: string;
  explanation: string;
  previewBaseHtml?: string;
  checks: PracticalCheckRule[];
}

export interface SyllabusRow {
  topic: string;
  remember: string[];
  understand: string[];
  apply: string[];
}

export interface ShuffledMCQ extends MCQQuestion {
  displayOptions: {
    displayLetter: 'A' | 'B' | 'C' | 'D';
    originalId: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
}

export interface ExamAnswers {
  part1: Record<string, 'A' | 'B' | 'C' | 'D'>;
  part2: Record<string, Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>>;
  part3: Record<string, string>;
}

export interface PracticalQuestionResult {
  questionId: string;
  passedCount: number;
  totalChecks: number;
  score: number;
  maxScore: number;
  checkResults: {
    id: string;
    label: string;
    passed: boolean;
  }[];
}

export interface GradingSummary {
  part1Correct: number;
  part1Total: number;
  part1Score: number;
  part1Max: number;

  part2CorrectStatements: number;
  part2TotalStatements: number;
  part2Score: number;
  part2Max: number;

  part3PassedCount: number;
  part3Total: number;
  part3Score: number;
  part3Max: number;
  part3Details: Record<string, PracticalQuestionResult>;

  totalScore: number;
  maxScore: number;
  rankLabel: string;
  feedbackTitle: string;
  feedbackSummary: string;
  weakTopics: string[];
  strengths: string[];
}
