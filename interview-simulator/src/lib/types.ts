export type QuestionCategory = 'behavioral' | 'case' | 'situational';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type AnswerMode = 'free-form' | 'multiple-choice';

export interface QuestionConfig {
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription?: string;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
}

export interface GeneratedQuestion {
  question: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  context?: string;
  multipleChoiceOptions: MultipleChoiceOption[];
}

export interface AnswerSubmission {
  question: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  answerMode: AnswerMode;
  answer: string;
  multipleChoiceOptions?: MultipleChoiceOption[];
  jobDescription?: string;
}

export interface StarEvaluation {
  situation: { present: boolean; feedback: string };
  task: { present: boolean; feedback: string };
  action: { present: boolean; feedback: string };
  result: { present: boolean; feedback: string };
}

export interface Feedback {
  overallScore: number;
  strengths: string[];
  improvements: string[];
  detailedAnalysis: string;
  starEvaluation?: StarEvaluation;
  suggestedAnswer: string;
}
