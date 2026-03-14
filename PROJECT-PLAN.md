# 🎯 QuizMaster - Kahoot Clone - Complete Project Plan

## 📋 Project Overview

**Name:** QuizMaster  
**Type:** Real-time multiplayer quiz platform (Kahoot clone)  
**Architecture:** Monorepo (Backend + Frontend + Shared)

---

## 🛠️ Tech Stack

### Monorepo Structure
```
quizmaster/
├── backend/          # AdonisJS 6 API
├── frontend/         # Next.js 16 App
├── shared/           # TypeScript types & constants
└── docs/            # Documentation
```

### Backend (AdonisJS 6)
- **Framework:** AdonisJS 6
- **Language:** TypeScript
- **Database:** PostgreSQL
- **Real-time:** Socket.IO Server
- **Authentication:** Access Tokens
- **Validation:** VineJS
- **File Upload:** AdonisJS Drive

### Frontend (Next.js 16)
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Real-time:** Socket.IO Client
- **State Management:** Zustand
- **Animations:** Framer Motion

### Shared Package
- **Purpose:** Shared TypeScript types, interfaces, constants
- **Prevents:** Type mismatches between frontend/backend
- **Includes:** DTOs, Enums, Game constants, API response types

---

## 🗄️ Complete Database Schema

### Users
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  role VARCHAR(20) DEFAULT 'student', -- 'teacher' | 'student'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Quizzes
```sql
CREATE TABLE quizzes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  cover_image VARCHAR(500),
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Questions
```sql
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type VARCHAR(50) NOT NULL, 
  -- 'multiple_choice' | 'true_false' | 'type_answer' | 'puzzle' | 'poll' | 'word_cloud' | 'open_ended' | 'slide'
  time_limit INTEGER DEFAULT 20, -- seconds
  points INTEGER DEFAULT 1000, -- 0, 1000, or 2000
  image_url VARCHAR(500),
  youtube_url VARCHAR(500),
  allow_multiple_correct BOOLEAN DEFAULT false,
  case_sensitive BOOLEAN DEFAULT false,
  correct_text_answer TEXT,
  image_reveal BOOLEAN DEFAULT false,
  order_position INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Answers
```sql
CREATE TABLE answers (
  id SERIAL PRIMARY KEY,
  question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
  answer_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT false,
  color VARCHAR(20), -- 'red' | 'blue' | 'yellow' | 'green'
  order_position INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Game Sessions
```sql
CREATE TABLE game_sessions (
  id SERIAL PRIMARY KEY,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  host_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  game_pin VARCHAR(6) UNIQUE NOT NULL,
  game_mode VARCHAR(20) DEFAULT 'classic', -- 'classic' | 'team' | 'challenge'
  status VARCHAR(20) DEFAULT 'waiting', -- 'waiting' | 'active' | 'finished'
  current_question_index INTEGER DEFAULT 0,
  show_questions_on_devices BOOLEAN DEFAULT false,
  timer_enabled BOOLEAN DEFAULT true,
  team_mode_enabled BOOLEAN DEFAULT false,
  players_per_team INTEGER DEFAULT 2,
  started_at TIMESTAMP,
  ended_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Game Players
```sql
CREATE TABLE game_players (
  id SERIAL PRIMARY KEY,
  game_session_id INTEGER REFERENCES game_sessions(id) ON DELETE CASCADE,
  nickname VARCHAR(100) NOT NULL,
  score INTEGER DEFAULT 0,
  joined_at TIMESTAMP DEFAULT NOW()
);
```

### Teams
```sql
CREATE TABLE teams (
  id SERIAL PRIMARY KEY,
  game_session_id INTEGER REFERENCES game_sessions(id) ON DELETE CASCADE,
  team_name VARCHAR(100) NOT NULL,
  color VARCHAR(20),
  total_score INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Team Members
```sql
CREATE TABLE team_members (
  id SERIAL PRIMARY KEY,
  team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE,
  game_player_id INTEGER REFERENCES game_players(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Player Answers
```sql
CREATE TABLE player_answers (
  id SERIAL PRIMARY KEY,
  game_player_id INTEGER REFERENCES game_players(id) ON DELETE CASCADE,
  question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
  answer_id INTEGER REFERENCES answers(id),
  text_answer TEXT,
  time_taken INTEGER, -- milliseconds
  points_earned INTEGER DEFAULT 0,
  answered_at TIMESTAMP DEFAULT NOW()
);
```

### Word Cloud Responses
```sql
CREATE TABLE word_cloud_responses (
  id SERIAL PRIMARY KEY,
  question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
  game_session_id INTEGER REFERENCES game_sessions(id) ON DELETE CASCADE,
  word TEXT NOT NULL,
  count INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎯 Game Modes

### 1. Classic (Live Game)
- Host displays on big screen
- Players answer on devices
- Real-time leaderboard
- Individual or team play

### 2. Team Mode
- 2-4 players per team
- Collaborative answering
- Team scores combined

### 3. Student-Paced (Challenge)
- Asynchronous play
- Students complete at own pace
- Timer optional
- Good for homework

---

## 📝 Question Types (MVP)

### Phase 1 (MVP)
1. ✅ **Multiple Choice** (2-4 options, colored buttons)
2. ✅ **True/False** (binary choice)
3. ✅ **Type Answer** (text input)
4. ✅ **Poll** (non-graded feedback)
5. ✅ **Slide** (content display, no question)

### Phase 2 (Future)
6. **Puzzle** (order/sequence)
7. **Word Cloud** (collective brainstorming)
8. **Open-Ended** (long-form text)

---

## 🎨 Color System (Kahoot Standard)

### Answer Colors
- **Red (Option 1):** #E21B3C - Triangle
- **Blue (Option 2):** #1368CE - Diamond
- **Yellow (Option 3):** #FFA602 - Circle
- **Green (Option 4):** #26890C - Square

### App Theme
- **Primary:** Purple (#46178F)
- **Background:** White / Light Gray
- **Accent:** Vibrant gradients

---

## 📊 Scoring System

### Point Calculation
```typescript
const calculatePoints = (timeTaken: number, timeLimit: number, maxPoints: number): number => {
  const timeRatio = timeTaken / (timeLimit * 1000); // Convert to ms
  const speedBonus = 1 - (timeRatio / 2);
  return Math.round(speedBonus * maxPoints);
};

// Examples:
// Answer immediately (0s): 1000 points (100%)
// Answer halfway (10s/20s): 750 points (75%)
// Answer last second (20s/20s): 500 points (50%)
```

---

## 🚀 API Endpoints (Backend)

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Quizzes
- `GET /api/quizzes` - List user's quizzes
- `POST /api/quizzes` - Create quiz
- `GET /api/quizzes/:id` - Get quiz details
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz
- `POST /api/quizzes/:id/duplicate` - Duplicate quiz

### Questions
- `POST /api/quizzes/:quizId/questions` - Add question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question
- `PUT /api/questions/:id/reorder` - Reorder questions

### Answers
- `POST /api/questions/:questionId/answers` - Add answer
- `PUT /api/answers/:id` - Update answer
- `DELETE /api/answers/:id` - Delete answer

### Game Sessions
- `POST /api/games/create` - Create game session (generate PIN)
- `GET /api/games/:pin` - Get game by PIN
- `POST /api/games/:pin/join` - Join game
- `POST /api/games/:pin/start` - Start game (host only)
- `POST /api/games/:pin/next-question` - Move to next question
- `POST /api/games/:pin/end` - End game
- `GET /api/games/:pin/results` - Get game results

### Player Actions
- `POST /api/games/:pin/answer` - Submit answer
- `GET /api/games/:pin/leaderboard` - Get current leaderboard

### File Upload
- `POST /api/upload/image` - Upload question image

---

## 🔌 WebSocket Events

### Server → Client

#### Lobby Events
- `player:joined` - New player joined
- `player:left` - Player left
- `game:started` - Game has started

#### Game Events
- `question:show` - Display question
- `question:timer` - Timer tick
- `question:end` - Time's up
- `answer:submitted` - Player submitted answer
- `results:show` - Show question results
- `leaderboard:update` - Updated leaderboard
- `game:ended` - Game finished

### Client → Server

#### Player Actions
- `player:join` - Join game with nickname
- `player:answer` - Submit answer
- `player:leave` - Leave game

#### Host Actions
- `host:start-game` - Start the game
- `host:next-question` - Move to next question
- `host:end-game` - End game early

---

## 📦 Shared Package Structure

```typescript
// shared/types/user.ts
export interface User {
  id: number;
  email: string;
  username: string;
  fullName: string;
  role: 'teacher' | 'student';
}

// shared/types/quiz.ts
export type QuestionType = 
  | 'multiple_choice' 
  | 'true_false' 
  | 'type_answer' 
  | 'poll' 
  | 'slide'
  | 'puzzle'
  | 'word_cloud'
  | 'open_ended';

export type GameMode = 'classic' | 'team' | 'challenge';
export type GameStatus = 'waiting' | 'active' | 'finished';
export type AnswerColor = 'red' | 'blue' | 'yellow' | 'green';

export interface Quiz {
  id: number;
  userId: number;
  title: string;
  description?: string;
  coverImage?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: number;
  quizId: number;
  questionText: string;
  questionType: QuestionType;
  timeLimit: number;
  points: number;
  imageUrl?: string;
  youtubeUrl?: string;
  allowMultipleCorrect: boolean;
  caseSensitive: boolean;
  correctTextAnswer?: string;
  imageReveal: boolean;
  orderPosition: number;
}

export interface Answer {
  id: number;
  questionId: number;
  answerText: string;
  isCorrect: boolean;
  color: AnswerColor;
  orderPosition: number;
}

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
}

export interface GamePlayer {
  id: number;
  gameSessionId: number;
  nickname: string;
  score: number;
}

// shared/constants/game.ts
export const ANSWER_COLORS = {
  red: '#E21B3C',
  blue: '#1368CE',
  yellow: '#FFA602',
  green: '#26890C',
} as const;

export const MAX_PLAYERS = 100;
export const PIN_LENGTH = 6;
export const DEFAULT_TIME_LIMIT = 20; // seconds
export const DEFAULT_POINTS = 1000;
```

---

## 🎯 Development Phases

### **Phase 1: Backend Foundation (Week 1)**
- [x] Initialize AdonisJS 6 project
- [x] Set up PostgreSQL database
- [x] Create all migrations
- [x] Set up authentication (access tokens)
- [x] Create User model & controller
- [x] Create shared types package
- [x] Basic project structure

### **Phase 2: Quiz Management (Week 2)**
- [ ] Quiz CRUD API
- [ ] Question CRUD API
- [ ] Answer CRUD API
- [ ] Image upload functionality
- [ ] Validation schemas (VineJS)
- [ ] Quiz ownership & permissions

### **Phase 3: Game Engine (Week 3)**
- [ ] Game session creation (PIN generation)
- [ ] WebSocket server setup
- [ ] Player join/leave logic
- [ ] Question synchronization
- [ ] Answer submission & validation
- [ ] Scoring algorithm
- [ ] Leaderboard calculation

### **Phase 4: Frontend Setup (Week 4)**
- [ ] Initialize Next.js 16 project
- [ ] Set up Tailwind + shadcn/ui
- [ ] Authentication pages (login/register)
- [ ] Quiz dashboard
- [ ] Quiz creator UI
- [ ] Question editor

### **Phase 5: Game UI (Week 5)**
- [ ] Host lobby screen
- [ ] Player join screen
- [ ] Question display (host)
- [ ] Answer interface (player)
- [ ] Leaderboard screen
- [ ] Results screen

### **Phase 6: Testing & Deploy (Week 6)**
- [ ] Integration testing
- [ ] WebSocket stability testing
- [ ] Responsive design
- [ ] PM2 deployment
- [ ] Cloudflare Tunnel
- [ ] Documentation

---

## 🚀 Deployment (VPS-First)

### PM2 Configuration
```javascript
module.exports = {
  apps: [
    {
      name: 'quizmaster-backend',
      cwd: '/data/.openclaw/workspace/quizmaster/backend',
      script: 'node',
      args: 'build/server.js',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        DB_HOST: '127.0.0.1',
        DB_PORT: 5432,
        DB_DATABASE: 'quizmaster',
      },
      autorestart: true,
      max_memory_restart: '512M'
    },
    {
      name: 'quizmaster-frontend',
      cwd: '/data/.openclaw/workspace/quizmaster/frontend',
      script: 'npm',
      args: 'start',
      interpreter: 'none',
      env: {
        PORT: 3000,
        NODE_ENV: 'production',
        NEXT_PUBLIC_API_URL: 'http://localhost:8000'
      },
      autorestart: true,
      max_memory_restart: '512M'
    }
  ]
};
```

---

## ✅ Success Criteria

- Quiz creation < 5 minutes
- Game load time < 3 seconds
- Support 50+ concurrent players
- Real-time latency < 200ms
- Mobile responsive
- Scoring accuracy 100%

---

**Last Updated:** 2026-03-08  
**Status:** Planning Complete - Ready for Implementation
