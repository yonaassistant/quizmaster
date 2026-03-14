/**
 * Game Session Types
 */

export type GameMode = 'classic' | 'team' | 'challenge';
export type GameStatus = 'waiting' | 'active' | 'finished';

export interface GameSession {
  id: number;
  quizId: number;
  hostId: number;
  gamePin: string;
  gameMode: GameMode;
  status: GameStatus;
  currentQuestionIndex: number;
  showQuestionsOnDevices: boolean;
  timerEnabled: boolean;
  teamModeEnabled: boolean;
  playersPerTeam: number;
  startedAt: string | null;
  endedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGameSessionDto {
  quizId: number;
  gameMode?: GameMode;
  showQuestionsOnDevices?: boolean;
  timerEnabled?: boolean;
  teamModeEnabled?: boolean;
  playersPerTeam?: number;
}

export interface GameSessionWithPlayers extends GameSession {
  players: GamePlayer[];
  quiz?: any; // Will be populated if needed
}

/**
 * Game Player Types
 */

export interface GamePlayer {
  id: number;
  gameSessionId: number;
  nickname: string;
  score: number;
  joinedAt: string;
}

export interface JoinGameDto {
  nickname: string;
}

export interface GamePlayerWithRank extends GamePlayer {
  rank: number;
}

/**
 * Team Types
 */

export interface Team {
  id: number;
  gameSessionId: number;
  teamName: string;
  color: string | null;
  totalScore: number;
  createdAt: string;
}

export interface TeamMember {
  id: number;
  teamId: number;
  gamePlayerId: number;
  createdAt: string;
}

/**
 * Player Answer Types
 */

export interface PlayerAnswer {
  id: number;
  gamePlayerId: number;
  questionId: number;
  answerId: number | null;
  textAnswer: string | null;
  timeTaken: number;
  pointsEarned: number;
  answeredAt: string;
}

export interface SubmitAnswerDto {
  questionId: number;
  answerId?: number;
  textAnswer?: string;
  timeTaken: number; // milliseconds
}

export interface AnswerResult {
  isCorrect: boolean;
  pointsEarned: number;
  correctAnswer?: string | number;
  timeTaken: number;
}

/**
 * Leaderboard Types
 */

export interface LeaderboardEntry {
  rank: number;
  playerId: number;
  nickname: string;
  score: number;
  isCurrentPlayer?: boolean;
}

export interface Leaderboard {
  entries: LeaderboardEntry[];
  totalPlayers: number;
  currentQuestionIndex: number;
}

/**
 * Game Results Types
 */

export interface GameResults {
  gamePin: string;
  quizTitle: string;
  totalQuestions: number;
  totalPlayers: number;
  leaderboard: LeaderboardEntry[];
  startedAt: string;
  endedAt: string;
  duration: number; // seconds
}

export interface PlayerReport {
  player: GamePlayer;
  totalScore: number;
  correctAnswers: number;
  incorrectAnswers: number;
  averageResponseTime: number;
  questionBreakdown: {
    questionId: number;
    questionText: string;
    isCorrect: boolean;
    pointsEarned: number;
    timeTaken: number;
  }[];
}

/**
 * Word Cloud Types
 */

export interface WordCloudResponse {
  id: number;
  questionId: number;
  gameSessionId: number;
  word: string;
  count: number;
  createdAt: string;
}

export interface WordCloudData {
  word: string;
  count: number;
  fontSize: number; // Calculated for display
}
