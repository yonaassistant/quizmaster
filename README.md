# 🎯 QuizMaster - Real-time Quiz Platform

A fully-featured Kahoot clone built with modern web technologies. Create quizzes, host live games, and compete in real-time!

## ✨ Features

### For Teachers/Hosts
- 📝 **Quiz Creator** - Build quizzes with multiple-choice questions
- 🎮 **Host Games** - Generate unique PINs and host live games
- 📊 **Real-time Dashboard** - See players join and answer live
- 🏆 **Leaderboards** - Track player rankings and scores
- 📈 **Results Analytics** - View detailed game results

### For Players
- 🔢 **PIN Entry** - Join games with 6-digit PINs
- 🎨 **Kahoot-style UI** - Colored answer buttons (Red, Blue, Yellow, Green)
- ⚡ **Real-time Gameplay** - Instant feedback on answers
- 🏅 **Live Rankings** - See your position on the leaderboard
- 🎉 **Results Screen** - Celebrate wins and view final standings

### Technical Features
- 🔐 **Authentication** - Secure login/register system
- 🔄 **Real-time** - WebSocket integration for live updates
- 📱 **Responsive** - Works on mobile, tablet, and desktop
- 🎯 **Type-safe** - Shared TypeScript types across frontend/backend
- ⚡ **Fast** - Optimized with Next.js 16 Turbopack

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** (App Router + Turbopack)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** (State management)
- **Socket.IO Client** (Real-time)
- **Axios** (HTTP client)

### Backend
- **AdonisJS 6** (API framework)
- **TypeScript**
- **PostgreSQL** (Database)
- **Socket.IO** (WebSocket server)
- **Lucid ORM** (Database queries)
- **VineJS** (Validation)

### Shared
- **@quizmaster/shared** (TypeScript types & constants)

---

## 📦 Project Structure

```
quizmaster/
├── backend/           # AdonisJS 6 API
│   ├── app/
│   │   ├── controllers/   # API controllers
│   │   ├── models/        # Lucid models
│   │   ├── validators/    # VineJS validators
│   │   └── services/      # WebSocket service
│   ├── database/
│   │   └── migrations/    # Database migrations
│   └── start/
│       └── routes.ts      # API routes
├── frontend/          # Next.js 16 App
│   ├── app/              # Pages (App Router)
│   ├── components/       # Reusable components
│   └── lib/             # API client, auth store
├── shared/            # Shared TypeScript types
│   └── src/
│       ├── types/        # Type definitions
│       ├── constants/    # Shared constants
│       └── dtos/        # Data transfer objects
└── ecosystem.config.js   # PM2 configuration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 22+
- PostgreSQL 17+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd quizmaster
```

2. **Install dependencies**
```bash
# Shared package
cd shared
npm install
npm run build

# Backend
cd ../backend
npm install

# Frontend
cd ../frontend
npm install
```

3. **Set up PostgreSQL**
```bash
# Start PostgreSQL
pg_ctl -D /path/to/data start

# Create database
createdb quizmaster
```

4. **Configure environment**

Backend `.env`:
```env
PORT=8000
NODE_ENV=development
HOST=0.0.0.0

DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=node
DB_PASSWORD=
DB_DATABASE=quizmaster

APP_KEY=<generate-random-key>
```

Frontend `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_URL=http://localhost:8000
```

5. **Run migrations**
```bash
cd backend
node ace migration:run
```

6. **Start development servers**

Terminal 1 (Backend):
```bash
cd backend
node ace serve --watch
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

7. **Access the app**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

---

## 🎮 How to Play

### As a Host (Teacher)

1. **Create an Account**
   - Visit http://localhost:3000/auth/register
   - Choose "Teacher" role
   - Complete registration

2. **Create a Quiz**
   - Login → Dashboard
   - Click "Create Quiz"
   - Add title, description
   - Add questions with 4 colored answers
   - Mark correct answers
   - Save quiz

3. **Host a Game**
   - Dashboard → Click "Host Game" on your quiz
   - Share the 6-digit PIN with players
   - Wait for players to join
   - Click "Start Game" when ready
   - Navigate through questions
   - View live leaderboard
   - See final results

### As a Player (Student)

1. **Join Game**
   - Visit http://localhost:3000/play
   - Enter the 6-digit PIN
   - Choose a nickname
   - Wait in lobby

2. **Play**
   - Read each question
   - Tap colored button to answer
   - Faster = more points!
   - See instant feedback
   - Wait for next question

3. **View Results**
   - See your final rank
   - View total score
   - Compare with others
   - Play again!

---

## 📊 Database Schema

### Users
- Authentication and user profiles
- Role-based access (teacher/student)

### Quizzes
- Quiz metadata (title, description, visibility)
- Belongs to a user (creator)

### Questions
- Question text, type, time limit, points
- Belongs to a quiz
- Ordered list

### Answers
- Answer text, correctness, color
- Belongs to a question
- 4 answers per question (Kahoot style)

### Game Sessions
- Active games with unique PINs
- Game mode, status, settings
- Links quiz, host, and players

### Game Players
- Players in a game session
- Nickname, score tracking

### Player Answers
- Answer submissions
- Time taken, points earned

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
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
- `PUT /api/quizzes/:quizId/questions/reorder` - Reorder

### Answers
- `POST /api/questions/:questionId/answers` - Add answer
- `PUT /api/answers/:id` - Update answer
- `DELETE /api/answers/:id` - Delete answer

### Games (Host)
- `POST /api/games/create` - Create game (generates PIN)
- `POST /api/games/:pin/start` - Start game
- `POST /api/games/:pin/next-question` - Next question
- `POST /api/games/:pin/end` - End game

### Games (Player)
- `GET /api/games/:pin` - Get game info
- `POST /api/games/:pin/join` - Join game
- `POST /api/games/:pin/answer` - Submit answer
- `GET /api/games/:pin/leaderboard` - Get rankings
- `GET /api/games/:pin/results` - Get final results

---

## 🔄 WebSocket Events

### Host Events
- `join-room` - Join game room
- `host:start-game` - Start the game
- `host:next-question` - Show next question
- `host:end-game` - End game
- Listen: `player:joined`, `player:left`, `answer:submitted`

### Player Events
- `join-room` - Join game room
- `player:join` - Announce player joined
- `player:answer` - Submit answer
- `player:leave` - Leave game
- Listen: `question:show`, `question:timer`, `question:end`, `game:started`, `game:ended`

### Server Events (Broadcast)
- `player:joined` - New player joined
- `player:left` - Player left
- `game:started` - Game has started
- `question:show` - Display question
- `question:timer` - Timer countdown
- `question:end` - Time's up
- `results:show` - Show question results
- `leaderboard:update` - Updated rankings
- `game:ended` - Game finished

---

## 🚢 Production Deployment

### Build

1. **Build shared package**
```bash
cd shared
npm run build
```

2. **Build backend**
```bash
cd backend
node ace build
```

3. **Build frontend**
```bash
cd frontend
npm run build
```

### Deploy with PM2

```bash
# From project root
pm2 start ecosystem.config.js

# Check status
pm2 list

# View logs
pm2 logs

# Restart
pm2 restart all

# Stop
pm2 stop all
```

### Cloudflare Tunnel (Public Access)

```bash
# Install cloudflared
brew install cloudflare/cloudflare/cloudflared

# Run tunnel (frontend)
cloudflared tunnel --url http://localhost:3000

# Run tunnel (backend)
cloudflared tunnel --url http://localhost:8000
```

---

## 🎨 Design System

### Colors
- **Primary Purple:** #A855F7 (purple-600)
- **Primary Blue:** #3B82F6 (blue-500)
- **Answer Colors (Kahoot):**
  - Red: #E21B3C
  - Blue: #1368CE
  - Yellow: #FFA602
  - Green: #26890C

### Typography
- **Font:** Geist Sans (Next.js default)
- **Headings:** Bold, large sizes
- **Body:** Regular weight, comfortable reading size

### Components
- **Cards:** Rounded-2xl with shadow-2xl
- **Buttons:** Rounded-lg with hover effects
- **Inputs:** Rounded-lg with focus rings
- **Gradients:** Purple to blue backgrounds

---

## 🧪 Testing

### Test User Credentials
```
Email: test@quizmaster.com
Password: password123
Role: Teacher
```

### Test Flow

1. **Create Quiz**
   - Login → Dashboard → Create Quiz
   - Title: "Test Quiz"
   - Add question: "What is 2+2?"
   - Answers: 3, 4, 5, 6 (mark "4" as correct)
   - Save

2. **Host Game**
   - Dashboard → "Host Game"
   - Note the PIN (e.g., 377938)

3. **Join as Player**
   - Open incognito window → http://localhost:3000/play
   - Enter PIN
   - Nickname: "Alice"
   - Join game

4. **Play Game**
   - Host: Click "Start Game"
   - Player: Answer question
   - Host: See live answer
   - Host: Click "Next Question" or "Show Results"

5. **View Results**
   - See leaderboard
   - Check scores
   - Celebrate! 🎉

---

## 📝 Development Notes

### Scoring Algorithm
```
points = (1 - timeTaken / timeLimit / 2) × maxPoints

Examples (20s limit, 1000 max points):
- Answer at 0s:  1000 points (100%)
- Answer at 5s:  875 points (87.5%)
- Answer at 10s: 750 points (75%)
- Answer at 15s: 625 points (62.5%)
- Answer at 20s: 500 points (50%)
```

### PIN Generation
- 6-digit unique code
- Validates uniqueness against database
- Valid for one game session

### Real-time Architecture
- Socket.IO for bidirectional communication
- Room-based broadcasting (game-{PIN})
- Event-driven architecture
- Automatic reconnection

---

## 🐛 Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify database exists: `psql -l | grep quizmaster`
- Check .env configuration
- Run migrations: `node ace migration:run`

### Frontend build errors
- Clear `.next` folder: `rm -rf frontend/.next`
- Reinstall dependencies: `npm install`
- Check Node.js version: `node -v` (should be 22+)

### WebSocket not connecting
- Verify backend is running
- Check NEXT_PUBLIC_WS_URL in .env.local
- Check browser console for errors
- Ensure ports 3000 and 8000 are not blocked

### Database errors
- Check PostgreSQL is running: `pg_ctl status`
- Verify connection settings in .env
- Check migration status: `node ace migration:status`

---

## 📄 License

MIT License - Feel free to use for educational purposes!

---

## 👏 Credits

**Inspired by:** Kahoot!  
**Built with:** ❤️ by Yona  
**Tech:** Next.js, AdonisJS, PostgreSQL, Socket.IO

---

## 🚀 Roadmap

### Completed ✅
- [x] Authentication system
- [x] Quiz creator
- [x] Question/answer management
- [x] Game hosting with PIN
- [x] Player join flow
- [x] Real-time gameplay
- [x] Leaderboards
- [x] Results screens

### Future Enhancements 💡
- [ ] Team mode (2v2, 4v4)
- [ ] More question types (True/False, Type Answer, Puzzle)
- [ ] Poll & Word Cloud questions
- [ ] Image uploads for questions
- [ ] Timer customization per question
- [ ] Power-ups & special features
- [ ] Sound effects & music
- [ ] Quiz templates
- [ ] Public quiz library
- [ ] Analytics dashboard
- [ ] Mobile apps (React Native)
- [ ] Video embed support
- [ ] Custom themes & branding

---

**Happy Quizzing! 🎉**
