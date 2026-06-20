export type ProviderType = 'openai' | 'nvidia';

export interface Question {
  id: string;
  type: 'multiple_choice' | 'true_false_not_given' | 'matching_headings' | 'fill_in_the_blanks';
  questionText: string;
  options?: string[]; // for multiple choice
  correctAnswer?: string; // used internally for evaluation, but maybe we don't send it to the UI directly to prevent cheating
}

export interface ReadingTest {
  id: string;
  title: string;
  passage: string;
  wordCount: number;
  difficulty: number;
  questions: Question[];
}

export interface EvaluationFeedback {
  questionId: string;
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
}

export interface TestResult {
  score: number;
  totalQuestions: number;
  accuracy: number;
  estimatedBand: number;
  timeTakenMs: number;
  feedback: EvaluationFeedback[];
}
