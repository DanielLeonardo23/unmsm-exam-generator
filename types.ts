export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  OPEN_TEXT = 'OPEN_TEXT'
}

export interface MultipleChoiceQuestion {
  id: number;
  text: string;
  options: string[];
  topic: string; // To track which syllabus point it covers
}

export interface CaseStudyQuestion {
  id: number;
  title: string;
  description: string;
}

export interface ExamData {
  meta: {
    semester: string;
    date: string;
    group: string;
    type: string;
  };
  part1: MultipleChoiceQuestion[];
  part2: {
    context: string;
    questions: CaseStudyQuestion[];
  };
}

export interface UserAnswers {
  part1: Record<number, number>; // questionId -> optionIndex
  part2: Record<number, string>; // questionId -> text answer
}

export interface QuestionFeedback {
  questionId: number;
  isCorrect: boolean; // Only relevant for MC
  score: number;
  maxScore: number;
  feedback: string;
  correctAnswer?: string; // For MC text
  correctOptionIndex?: number; // For MC index (0-3)
}

export interface ExamFeedback {
  totalScore: number;
  maxTotalScore: number;
  part1Score: number;
  part2Score: number;
  generalFeedback: string;
  details: Record<number, QuestionFeedback>;
}
