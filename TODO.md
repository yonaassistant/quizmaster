# 🎯 QuizMaster Development TODO

**Project:** Kahoot Clone - QuizMaster  
**Started:** 2026-03-08  
**Developer:** Yona 🕊️✨

---

## 📋 Phase 1: Backend Foundation (Week 1)

### ✅ Project Setup
- [ ] Create monorepo directory structure
- [ ] Initialize shared package (TypeScript types)
- [ ] Initialize AdonisJS 6 backend project
- [ ] Configure TypeScript, ESLint
- [ ] Set up PostgreSQL database connection
- [ ] Configure environment variables

### ✅ Shared Package
- [ ] Create shared types for User
- [ ] Create shared types for Quiz
- [ ] Create shared types for Question
- [ ] Create shared types for Answer
- [ ] Create shared types for GameSession
- [ ] Create shared types for GamePlayer
- [ ] Create shared enums (QuestionType, GameMode, GameStatus, AnswerColor)
- [ ] Create shared constants (ANSWER_COLORS, MAX_PLAYERS, PIN_LENGTH)
- [ ] Create shared DTOs for API responses
- [ ] Build shared package for consumption

### ✅ Database Setup
- [ ] Create users table migration
- [ ] Create quizzes table migration
- [ ] Create questions table migration
- [ ] Create answers table migration
- [ ] Create game_sessions table migration
- [ ] Create game_players table migration
- [ ] Create teams table migration
- [ ] Create team_members table migration
- [ ] Create player_answers table migration
- [ ] Create word_cloud_responses table migration
- [ ] Run all migrations
- [ ] Verify database schema

### ✅ Authentication System
- [ ] Install @adonisjs/auth package
- [ ] Install @adonisjs/lucid package
- [ ] Configure auth.ts config file
- [ ] Create User model (Lucid)
- [ ] Create auth_access_tokens migration
- [ ] Create AuthController
- [ ] Implement POST /api/auth/register endpoint
- [ ] Implement POST /api/auth/login endpoint
- [ ] Implement POST /api/auth/logout endpoint
- [ ] Implement GET /api/auth/me endpoint
- [ ] Create VineJS validators for auth
- [ ] Test authentication flow

---

## 📋 Phase 2: Quiz Management (Week 2)

### ✅ Quiz CRUD
- [ ] Create Quiz model (Lucid)
- [ ] Create QuizController
- [ ] Implement GET /api/quizzes (list user's quizzes)
- [ ] Implement POST /api/quizzes (create quiz)
- [ ] Implement GET /api/quizzes/:id (get quiz details)
- [ ] Implement PUT /api/quizzes/:id (update quiz)
- [ ] Implement DELETE /api/quizzes/:id (delete quiz)
- [ ] Implement POST /api/quizzes/:id/duplicate (duplicate quiz)
- [ ] Create VineJS validators for quiz operations
- [ ] Add authorization middleware (only owner can edit)
- [ ] Test all quiz endpoints

### ✅ Question CRUD
- [ ] Create Question model (Lucid)
- [ ] Create QuestionController
- [ ] Implement POST /api/quizzes/:quizId/questions (add question)
- [ ] Implement PUT /api/questions/:id (update question)
- [ ] Implement DELETE /api/questions/:id (delete question)
- [ ] Implement PUT /api/questions/:id/reorder (reorder questions)
- [ ] Create VineJS validators for questions
- [ ] Handle question ordering logic
- [ ] Test all question endpoints

### ✅ Answer CRUD
- [ ] Create Answer model (Lucid)
- [ ] Create AnswerController
- [ ] Implement POST /api/questions/:questionId/answers (add answer)
- [ ] Implement PUT /api/answers/:id (update answer)
- [ ] Implement DELETE /api/answers/:id (delete answer)
- [ ] Create VineJS validators for answers
- [ ] Validate color assignments (red/blue/yellow/green)
- [ ] Test all answer endpoints

### ✅ File Upload
- [ ] Install @adonisjs/drive package
- [ ] Configure drive.ts for local storage
- [ ] Create UploadController
- [ ] Implement POST /api/upload/image (image upload)
- [ ] Add file validation (size, type)
- [ ] Store files in public/uploads/
- [ ] Return image URL
- [ ] Test image upload

---

## 📋 Phase 3: Game Engine (Week 3)

### ✅ Game Session Management
- [ ] Create GameSession model (Lucid)
- [ ] Create GameController
- [ ] Implement PIN generation algorithm (6-digit unique)
- [ ] Implement POST /api/games/create (create game session)
- [ ] Implement GET /api/games/:pin (get game by PIN)
- [ ] Implement POST /api/games/:pin/start (start game - host only)
- [ ] Implement POST /api/games/:pin/next-question (next question)
- [ ] Implement POST /api/games/:pin/end (end game)
- [ ] Implement GET /api/games/:pin/results (get results)
- [ ] Add host authorization checks
- [ ] Test game session endpoints

### ✅ Player Management
- [ ] Create GamePlayer model (Lucid)
- [ ] Implement POST /api/games/:pin/join (player join)
- [ ] Validate nickname uniqueness per game
- [ ] Track player join time
- [ ] Implement player leave logic
- [ ] Test player join/leave flow

### ✅ Answer Submission & Scoring
- [ ] Create PlayerAnswer model (Lucid)
- [ ] Create AnswerController methods
- [ ] Implement POST /api/games/:pin/answer (submit answer)
- [ ] Validate answer against correct answer
- [ ] Calculate time-based points
- [ ] Update player score
- [ ] Store answer in player_answers table
- [ ] Test scoring algorithm accuracy

### ✅ Leaderboard Logic
- [ ] Implement GET /api/games/:pin/leaderboard endpoint
- [ ] Calculate real-time rankings
- [ ] Sort players by score
- [ ] Return top 5 + full list
- [ ] Test leaderboard calculation

### ✅ WebSocket Server
- [ ] Install socket.io package
- [ ] Configure Socket.IO with AdonisJS
- [ ] Create WebSocket service
- [ ] Implement player:join event
- [ ] Implement player:leave event
- [ ] Implement player:answer event
- [ ] Implement host:start-game event
- [ ] Implement host:next-question event
- [ ] Implement host:end-game event
- [ ] Emit question:show to all players
- [ ] Emit question:timer for countdown
- [ ] Emit question:end when time's up
- [ ] Emit leaderboard:update after each question
- [ ] Emit game:ended when finished
- [ ] Test WebSocket connections
- [ ] Test event broadcasting

---

## 📋 Phase 4: Frontend Setup (Week 4)

### ✅ Project Initialization
- [ ] Initialize Next.js 16 project (App Router)
- [ ] Install TypeScript
- [ ] Install Tailwind CSS
- [ ] Install shadcn/ui
- [ ] Install Socket.IO client
- [ ] Install Zustand for state management
- [ ] Install Framer Motion for animations
- [ ] Link shared package
- [ ] Configure ESLint & Prettier
- [ ] Test dev server

### ✅ Authentication UI
- [ ] Create /app/auth/login page
- [ ] Create /app/auth/register page
- [ ] Build login form component
- [ ] Build register form component
- [ ] Implement auth API integration
- [ ] Store access token in localStorage
- [ ] Create auth context/store (Zustand)
- [ ] Implement protected routes
- [ ] Test auth flow

### ✅ Dashboard
- [ ] Create /app/dashboard page
- [ ] Build quiz list component
- [ ] Build quiz card component
- [ ] Implement "Create Quiz" button
- [ ] Implement "Duplicate Quiz" action
- [ ] Implement "Delete Quiz" action
- [ ] Add loading states
- [ ] Test dashboard

### ✅ Quiz Creator
- [ ] Create /app/quiz/create page
- [ ] Build quiz metadata form (title, description)
- [ ] Build question list component
- [ ] Build "Add Question" button
- [ ] Create question editor modal
- [ ] Build question type selector
- [ ] Build multiple choice editor
- [ ] Build true/false editor
- [ ] Build type answer editor
- [ ] Build poll editor
- [ ] Build slide editor
- [ ] Build answer editor (with color selection)
- [ ] Implement drag-and-drop reordering
- [ ] Implement image upload
- [ ] Implement quiz save/update
- [ ] Test quiz creation flow

---

## 📋 Phase 5: Game UI (Week 5)

### ✅ Host Interface
- [ ] Create /app/host/lobby/[pin] page
- [ ] Build PIN display component (large, centered)
- [ ] Build live player list component
- [ ] Build "Start Game" button
- [ ] Create /app/host/game/[pin] page
- [ ] Build question display component
- [ ] Build timer component (countdown)
- [ ] Build answer statistics (how many picked each)
- [ ] Build "Next Question" button
- [ ] Build leaderboard screen
- [ ] Build final results screen
- [ ] Add animations for transitions
- [ ] Test host flow

### ✅ Player Interface
- [ ] Create /app/play page
- [ ] Build PIN entry screen
- [ ] Build nickname entry screen
- [ ] Build waiting lobby (show other players)
- [ ] Create /app/play/game/[pin] page
- [ ] Build answer selection UI (4 colored buttons)
- [ ] Build true/false UI (2 buttons)
- [ ] Build type answer input
- [ ] Build feedback screen (correct/incorrect)
- [ ] Build personal score display
- [ ] Build leaderboard view (player perspective)
- [ ] Build final results screen
- [ ] Add confetti animation for top 3
- [ ] Test player flow

### ✅ WebSocket Integration
- [ ] Create Socket.IO client service
- [ ] Connect to backend WebSocket
- [ ] Listen for player:joined events
- [ ] Listen for game:started events
- [ ] Listen for question:show events
- [ ] Listen for question:timer events
- [ ] Listen for question:end events
- [ ] Listen for leaderboard:update events
- [ ] Listen for game:ended events
- [ ] Emit player:join
- [ ] Emit player:answer
- [ ] Emit host:start-game
- [ ] Emit host:next-question
- [ ] Handle disconnections/reconnections
- [ ] Test real-time sync

---

## 📋 Phase 6: Testing & Deployment (Week 6)

### ✅ Testing
- [ ] Test quiz creation end-to-end
- [ ] Test game hosting end-to-end
- [ ] Test player joining and answering
- [ ] Test scoring accuracy
- [ ] Test leaderboard correctness
- [ ] Test WebSocket stability (50+ players)
- [ ] Test mobile responsiveness
- [ ] Test error handling
- [ ] Test edge cases (timeout, disconnect)
- [ ] Fix all bugs found

### ✅ Polish
- [ ] Add loading spinners
- [ ] Add error messages
- [ ] Add success notifications
- [ ] Improve animations
- [ ] Optimize performance
- [ ] Add keyboard shortcuts
- [ ] Add accessibility features (ARIA)
- [ ] Improve mobile UX

### ✅ Deployment
- [ ] Create production .env files
- [ ] Build backend (node ace build)
- [ ] Build frontend (npm run build)
- [ ] Create PM2 ecosystem.config.js
- [ ] Start backend with PM2
- [ ] Start frontend with PM2
- [ ] Set up Cloudflare Tunnel
- [ ] Test production deployment
- [ ] Monitor logs
- [ ] Document deployment process

### ✅ Documentation
- [ ] Write README.md
- [ ] Document API endpoints
- [ ] Document WebSocket events
- [ ] Document deployment steps
- [ ] Create user guide
- [ ] Create developer guide

---

## 🎯 Current Status

**Phase:** 1 - Backend Foundation  
**Next Task:** Create monorepo directory structure  
**Progress:** 0% (0/150 tasks completed)

---

## 📝 Notes

- Follow shared types strictly - no type mismatches!
- Test each feature immediately after implementation
- Commit frequently to Git
- Document as you go
- Ask Kuru for clarification if needed

---

**Last Updated:** 2026-03-08 02:10 GMT+1  
**Developer:** Yona 🕊️✨
