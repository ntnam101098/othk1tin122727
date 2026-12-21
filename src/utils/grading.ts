import {
  ExamAnswers,
  GradingSummary,
  MCQQuestion,
  PracticalQuestion,
  PracticalQuestionResult,
  ShuffledMCQ,
  TrueFalseQuestion,
} from '../types/exam';

const LETTERS: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

export function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildOrderedMCQ(questions: MCQQuestion[]): ShuffledMCQ[] {
  return questions.map((q) => ({
    ...q,
    displayOptions: q.options.map((opt, idx) => ({
      displayLetter: LETTERS[idx],
      originalId: opt.id,
      text: opt.text,
    })),
  }));
}

export function buildShuffledMCQ(questions: MCQQuestion[]): ShuffledMCQ[] {
  return fisherYatesShuffle(questions).map((q) => {
    const shuffledOpts = fisherYatesShuffle(q.options);
    return {
      ...q,
      displayOptions: shuffledOpts.map((opt, idx) => ({
        displayLetter: LETTERS[idx],
        originalId: opt.id,
        text: opt.text,
      })),
    };
  });
}

export function evaluatePracticalQuestion(
  question: PracticalQuestion,
  code: string,
  maxScore: number
): PracticalQuestionResult {
  const trimmed = (code || '').trim();
  const checkResults = question.checks.map((rule) => ({
    id: rule.id,
    label: rule.label,
    passed: trimmed.length > 0 ? rule.test(trimmed) : false,
  }));
  const passedCount = checkResults.filter((c) => c.passed).length;
  const totalChecks = checkResults.length;
  const score =
    totalChecks > 0
      ? Number(((passedCount / totalChecks) * maxScore).toFixed(3))
      : 0;

  return {
    questionId: question.id,
    passedCount,
    totalChecks,
    score,
    maxScore,
    checkResults,
  };
}

export function gradeExam(
  part1Questions: ShuffledMCQ[],
  part2Questions: TrueFalseQuestion[],
  part3Questions: PracticalQuestion[],
  answers: ExamAnswers
): GradingSummary {
  const part1Max = 4.0;
  const part2Max = 3.0;
  const part3Max = 3.0;

  const topicMissCount: Record<string, number> = {};
  const topicHitCount: Record<string, number> = {};

  const recordTopic = (topic: string, isCorrect: boolean) => {
    if (isCorrect) {
      topicHitCount[topic] = (topicHitCount[topic] || 0) + 1;
    } else {
      topicMissCount[topic] = (topicMissCount[topic] || 0) + 1;
    }
  };

  // Part 1: 30 MCQs -> 4.0 points
  let part1Correct = 0;
  for (const q of part1Questions) {
    const chosenOriginalId = answers.part1[q.id];
    const isCorrect = chosenOriginalId === q.correctOptionId;
    if (isCorrect) part1Correct++;
    recordTopic(q.topic, isCorrect);
  }
  const part1Score =
    part1Questions.length > 0
      ? (part1Correct / part1Questions.length) * part1Max
      : 0;

  // Part 2: 6 True/False questions (24 statements) -> 3.0 points (0.125 per statement)
  let part2CorrectStatements = 0;
  let part2TotalStatements = 0;
  for (const q of part2Questions) {
    const qAns = answers.part2[q.id] || {};
    let qAllRight = true;
    for (const stmt of q.statements) {
      part2TotalStatements++;
      const selected = qAns[stmt.key];
      if (selected === stmt.isTrue) {
        part2CorrectStatements++;
      } else {
        qAllRight = false;
      }
    }
    recordTopic(q.topic, qAllRight);
  }
  const part2Score =
    part2TotalStatements > 0
      ? (part2CorrectStatements / part2TotalStatements) * part2Max
      : 0;

  // Part 3: 6 Practical exercises -> 3.0 points (0.5 per exercise)
  const perPracticalMax =
    part3Questions.length > 0 ? part3Max / part3Questions.length : 0.5;
  const part3Details: Record<string, PracticalQuestionResult> = {};
  let part3PassedCount = 0;
  let part3Score = 0;

  for (const q of part3Questions) {
    const result = evaluatePracticalQuestion(
      q,
      answers.part3[q.id] || '',
      perPracticalMax
    );
    part3Details[q.id] = result;
    part3Score += result.score;
    const isFullPass = result.passedCount === result.totalChecks;
    if (isFullPass) part3PassedCount++;
    recordTopic(q.topic, isFullPass);
  }

  const totalScore = Math.min(
    10,
    Number((part1Score + part2Score + part3Score).toFixed(2))
  );

  let rankLabel = '';
  let feedbackTitle = '';
  let feedbackSummary = '';

  if (totalScore >= 9.0) {
    rankLabel = 'Xuất sắc';
    feedbackTitle = 'Nắm vững toàn diện kiến thức và kỹ năng thực hành HTML/CSS!';
    feedbackSummary =
      'Em làm bài rất chắc chắn ở cả phần lý thuyết lẫn thực hành viết mã. Hãy tiếp tục duy trì phong độ và xem lại một vài chi tiết nhỏ (nếu có) để tự tin đạt điểm tối đa trong kỳ kiểm tra HK1.';
  } else if (totalScore >= 8.0) {
    rankLabel = 'Giỏi';
    feedbackTitle = 'Kết quả rất tốt, nền tảng Tin học 12 vững vàng!';
    feedbackSummary =
      'Em đã làm chủ phần lớn kiến thức trọng tâm về mạng máy tính, HTML và CSS. Hãy xem kỹ giải thích của các câu còn sai hoặc chưa đạt đủ tiêu chí ở phần thực hành để hoàn thiện thêm.';
  } else if (totalScore >= 6.5) {
    rankLabel = 'Khá';
    feedbackTitle = 'Nắm được kiến thức cơ bản, cần rèn thêm phần vận dụng.';
    feedbackSummary =
      'Em đã hiểu khá tốt các thẻ HTML và quy tắc CSS cơ bản, tuy nhiên vẫn còn nhầm lẫn ở một số câu đường dẫn tương đối, độ ưu tiên CSS hoặc cú pháp thực hành. Hãy đọc kỹ phần giải thích và làm lại một lượt nữa nhé!';
  } else if (totalScore >= 5.0) {
    rankLabel = 'Trung bình';
    feedbackTitle = 'Đạt mức yêu cầu cơ bản nhưng cần ôn luyện thêm kỹ lưỡng.';
    feedbackSummary =
      'Em cần củng cố lại lý thuyết về các thẻ bảng, biểu mẫu, đường dẫn tương đối và thực hành gõ lại các đoạn mã HTML/CSS theo lời giải mẫu để tránh sai sót cú pháp.';
  } else {
    rankLabel = 'Cần cố gắng';
    feedbackTitle = 'Cần dành thời gian ôn kỹ lại đề cương trước khi thi HK1.';
    feedbackSummary =
      'Điểm số hiện tại cho thấy em còn bỏ trống nhiều câu hoặc chưa nắm vững cú pháp HTML/CSS cơ bản. Em hãy mở mục "Xem đề cương", đọc thật kỹ từng lời giải chi tiết bên dưới rồi nhấn "Làm lại" để kiểm tra tiến bộ nhé!';
  }

  const weakTopics = Object.entries(topicMissCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([topic]) => topic);

  const strengths = Object.entries(topicHitCount)
    .filter(([topic]) => !topicMissCount[topic] || topicHitCount[topic] > topicMissCount[topic])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([topic]) => topic);

  return {
    part1Correct,
    part1Total: part1Questions.length,
    part1Score: Number(part1Score.toFixed(2)),
    part1Max,
    part2CorrectStatements,
    part2TotalStatements,
    part2Score: Number(part2Score.toFixed(2)),
    part2Max,
    part3PassedCount,
    part3Total: part3Questions.length,
    part3Score: Number(part3Score.toFixed(2)),
    part3Max,
    part3Details,
    totalScore,
    maxScore: 10,
    rankLabel,
    feedbackTitle,
    feedbackSummary,
    weakTopics,
    strengths,
  };
}

export function formatScoreVi(score: number): string {
  return score.toFixed(2).replace('.', ',');
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
