/**
 * Quiz Types
 */

export interface Quiz {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  coverImage: string | null;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuizDto {
  title: string;
  description?: string;
  coverImage?: string;
  isPublic?: boolean;
}

export interface UpdateQuizDto {
  title?: string;
  description?: string;
  coverImage?: string;
  isPublic?: boolean;
}

export interface QuizWithQuestions extends Quiz {
  questions: Question[];
}

/**
 * Question Types
 */

export type QuestionType = 
  | 'multiple_choice' 
  | 'true_false' 
  | 'type_answer' 
  | 'poll' 
  | 'slide'
  | 'puzzle'
  | 'word_cloud'
  | 'open_ended';

export interface Question {
  id: number;
  quizId: number;
  questionText: string;
  questionType: QuestionType;
  timeLimit: number;
  points: number;
  imageUrl: string | null;
  youtubeUrl: string | null;
  allowMultipleCorrect: boolean;
  caseSensitive: boolean;
  correctTextAnswer: string | null;
  imageReveal: boolean;
  orderPosition: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuestionDto {
  questionText: string;
  questionType: QuestionType;
  timeLimit?: number;
  points?: number;
  imageUrl?: string;
  youtubeUrl?: string;
  allowMultipleCorrect?: boolean;
  caseSensitive?: boolean;
  correctTextAnswer?: string;
  imageReveal?: boolean;
  orderPosition: number;
}

export interface UpdateQuestionDto {
  questionText?: string;
  questionType?: QuestionType;
  timeLimit?: number;
  points?: number;
  imageUrl?: string;
  youtubeUrl?: string;
  allowMultipleCorrect?: boolean;
  caseSensitive?: boolean;
  correctTextAnswer?: string;
  imageReveal?: boolean;
  orderPosition?: number;
}

export interface QuestionWithAnswers extends Question {
  answers: Answer[];
}

/**
 * Answer Types
 */

export type AnswerColor = 'red' | 'blue' | 'yellow' | 'green';

export interface Answer {
  id: number;
  questionId: number;
  answerText: string;
  isCorrect: boolean;
  color: AnswerColor | null;
  orderPosition: number;
  createdAt: string;
}

export interface CreateAnswerDto {
  answerText: string;
  isCorrect: boolean;
  color?: AnswerColor;
  orderPosition: number;
}

export interface UpdateAnswerDto {
  answerText?: string;
  isCorrect?: boolean;
  color?: AnswerColor;
  orderPosition?: number;
}
