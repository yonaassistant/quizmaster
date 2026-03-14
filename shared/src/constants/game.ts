/**
 * Game Constants
 */

/**
 * Answer Colors (Kahoot Standard)
 */
export const ANSWER_COLORS = {
  red: '#E21B3C',
  blue: '#1368CE',
  yellow: '#FFA602',
  green: '#26890C',
} as const;

/**
 * Answer Shapes (for UI consistency)
 */
export const ANSWER_SHAPES = {
  red: 'triangle',
  blue: 'diamond',
  yellow: 'circle',
  green: 'square',
} as const;

/**
 * Game Limits
 */
export const MAX_PLAYERS = 100;
export const MAX_TEAMS = 25;
export const MIN_PLAYERS_PER_TEAM = 2;
export const MAX_PLAYERS_PER_TEAM = 4;
export const PIN_LENGTH = 6;
export const MAX_PIN_ATTEMPTS = 3;

/**
 * Question Limits
 */
export const MIN_QUESTIONS_PER_QUIZ = 1;
export const MAX_QUESTIONS_PER_QUIZ = 100;
export const MIN_ANSWERS_PER_QUESTION = 2;
export const MAX_ANSWERS_PER_QUESTION = 4;

/**
 * Time Limits (seconds)
 */
export const MIN_TIME_LIMIT = 5;
export const MAX_TIME_LIMIT = 240; // 4 minutes
export const DEFAULT_TIME_LIMIT = 20;

/**
 * Points
 */
export const POINT_OPTIONS = [0, 1000, 2000] as const;
export const DEFAULT_POINTS = 1000;
export const MIN_POINTS = 0;
export const MAX_POINTS = 2000;

/**
 * Point Calculation
 * Formula: points = (1 - (timeTaken / timeLimit) / 2) * maxPoints
 * - Immediate answer (0s): 100% of points
 * - Halfway (50%): 75% of points
 * - Last second (100%): 50% of points
 * 
 * Examples (20s limit, 1000 max points):
 * - 0s  → 1000 points (100%)
 * - 5s  → 875 points (87.5%)
 * - 10s → 750 points (75%)
 * - 15s → 625 points (62.5%)
 * - 20s → 500 points (50%)
 */
export const calculatePoints = (
  timeTaken: number, // seconds (time player took to answer)
  timeLimit: number, // seconds (question time limit)
  maxPoints: number  // maximum points possible
): number => {
  // Ensure timeTaken doesn't exceed timeLimit
  const clampedTime = Math.min(timeTaken, timeLimit);
  // Calculate ratio of time used (0 = instant, 1 = last second)
  const timeRatio = clampedTime / timeLimit;
  // Speed bonus: 100% instant → 50% at deadline
  const speedBonus = 1 - timeRatio / 2;
  // Return rounded points
  return Math.round(speedBonus * maxPoints);
};

/**
 * File Upload Limits
 */
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

/**
 * Text Limits
 */
export const MAX_QUIZ_TITLE_LENGTH = 255;
export const MAX_QUIZ_DESCRIPTION_LENGTH = 1000;
export const MAX_QUESTION_TEXT_LENGTH = 500;
export const MAX_ANSWER_TEXT_LENGTH = 200;
export const MAX_NICKNAME_LENGTH = 50;
export const MAX_WORD_CLOUD_WORD_LENGTH = 100;

/**
 * Theme Colors
 */
export const THEME_COLORS = {
  primary: '#46178F',
  primaryLight: '#5E22B5',
  primaryDark: '#2F0F5F',
  background: '#FFFFFF',
  backgroundLight: '#F5F5F5',
  backgroundDark: '#E0E0E0',
  text: '#212121',
  textLight: '#757575',
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
} as const;

/**
 * WebSocket Event Names
 */
export const SOCKET_EVENTS = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'error',

  // Player Events (Client → Server)
  PLAYER_JOIN: 'player:join',
  PLAYER_LEAVE: 'player:leave',
  PLAYER_ANSWER: 'player:answer',

  // Host Events (Client → Server)
  HOST_START_GAME: 'host:start-game',
  HOST_NEXT_QUESTION: 'host:next-question',
  HOST_END_GAME: 'host:end-game',

  // Server Events (Server → Client)
  PLAYER_JOINED: 'player:joined',
  PLAYER_LEFT: 'player:left',
  GAME_STARTED: 'game:started',
  QUESTION_SHOW: 'question:show',
  QUESTION_TIMER: 'question:timer',
  QUESTION_END: 'question:end',
  ANSWER_SUBMITTED: 'answer:submitted',
  RESULTS_SHOW: 'results:show',
  LEADERBOARD_UPDATE: 'leaderboard:update',
  GAME_ENDED: 'game:ended',
} as const;

/**
 * API Response Status
 */
export const API_STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  VALIDATION_ERROR: 'validation_error',
  UNAUTHORIZED: 'unauthorized',
  FORBIDDEN: 'forbidden',
  NOT_FOUND: 'not_found',
} as const;
