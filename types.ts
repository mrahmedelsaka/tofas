
export interface Question {
  id: number;
  text: string;
  code: string;
  options: string[];
  correctAnswer: string;
}

export type QuizStatus = 'idle' | 'running' | 'finished';

export interface QuizState {
  studentName: string;
  currentQuestionIndex: number;
  score: number;
  timeLeft: number;
  status: QuizStatus;
  answers: (string | null)[];
  isDarkMode: boolean;
}
