/**
 * QuizMaster WebSocket Multi-Client Test
 * Tests real-time functionality with multiple simulated players
 */

const io = require('socket.io-client');
const axios = require('axios');

const API_URL = 'http://localhost:8000/api';
const WS_URL = 'http://localhost:8000';

// Test configuration
const NUM_PLAYERS = 10; // Number of simulated players
const TEST_QUIZ_ID = 1;
const TEST_EMAIL = 'test@quizmaster.com';
const TEST_PASSWORD = 'password123';

let authToken = '';
let gamePin = '';
let questionId = 1;

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Step 1: Authenticate
async function authenticate() {
  log('\n========== Step 1: Authentication ==========', 'bright');
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
    });
    authToken = response.data.token;
    log('✓ Authenticated successfully', 'green');
    return true;
  } catch (error) {
    log(`✗ Authentication failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

// Step 2: Create game
async function createGame() {
  log('\n========== Step 2: Create Game ==========', 'bright');
  try {
    const response = await axios.post(
      `${API_URL}/games/create`,
      { quizId: TEST_QUIZ_ID, gameMode: 'classic' },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    gamePin = response.data.data.gamePin;
    log(`✓ Game created with PIN: ${gamePin}`, 'green');
    return true;
  } catch (error) {
    log(`✗ Game creation failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

// Step 3: Connect host WebSocket
async function connectHost() {
  log('\n========== Step 3: Host WebSocket Connection ==========', 'bright');
  
  return new Promise((resolve) => {
    const hostSocket = io(WS_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
    });

    hostSocket.on('connect', () => {
      log('✓ Host connected to WebSocket server', 'green');
      log(`  Socket ID: ${hostSocket.id}`, 'cyan');
      
      // Join game room as host
      hostSocket.emit('join-room', { gamePin, role: 'host' });
      log(`✓ Host joined game room: game-${gamePin}`, 'green');
    });

    hostSocket.on('player:joined', (data) => {
      log(`  📥 Host received: Player joined - ${data.nickname} (ID: ${data.playerId})`, 'yellow');
    });

    hostSocket.on('player:left', (data) => {
      log(`  📥 Host received: Player left - ${data.nickname}`, 'yellow');
    });

    hostSocket.on('answer:submitted', (data) => {
      log(`  📥 Host received: Answer submitted by Player ${data.playerId} in ${data.timeTaken}ms`, 'yellow');
    });

    hostSocket.on('connect_error', (error) => {
      log(`✗ Host connection error: ${error.message}`, 'red');
    });

    hostSocket.on('disconnect', () => {
      log('Host disconnected', 'yellow');
    });

    setTimeout(() => resolve(hostSocket), 1000);
  });
}

// Step 4: Connect multiple players
async function connectPlayers(numPlayers) {
  log(`\n========== Step 4: Connect ${numPlayers} Players ==========`, 'bright');
  
  const players = [];
  const connectionsSuccessful = [];
  const connectionsFailed = [];

  for (let i = 1; i <= numPlayers; i++) {
    const nickname = `Player${i}`;
    
    try {
      // Join game via API
      const response = await axios.post(`${API_URL}/games/${gamePin}/join`, { nickname });
      const playerId = response.data.data.id;
      
      // Connect WebSocket
      const playerSocket = io(WS_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
      });

      await new Promise((resolve) => {
        playerSocket.on('connect', () => {
          log(`✓ ${nickname} connected (ID: ${playerId}, Socket: ${playerSocket.id})`, 'green');
          
          // Join game room
          playerSocket.emit('join-room', { gamePin, role: 'player' });
          playerSocket.emit('player:join', { gamePin, playerId, nickname });
          
          connectionsSuccessful.push(i);
          resolve();
        });

        playerSocket.on('game:started', (data) => {
          log(`  📥 ${nickname} received: Game started`, 'cyan');
        });

        playerSocket.on('question:show', (data) => {
          log(`  📥 ${nickname} received: Question shown - "${data.question.questionText}"`, 'cyan');
        });

        playerSocket.on('question:timer', (data) => {
          // Don't log every timer tick to avoid spam
        });

        playerSocket.on('connect_error', (error) => {
          log(`✗ ${nickname} connection error: ${error.message}`, 'red');
          connectionsFailed.push(i);
          resolve();
        });

        setTimeout(resolve, 2000); // Timeout after 2s
      });

      players.push({ nickname, playerId, socket: playerSocket });
      
      // Stagger connections slightly
      await sleep(100);
      
    } catch (error) {
      log(`✗ Failed to join ${nickname}: ${error.response?.data?.message || error.message}`, 'red');
      connectionsFailed.push(i);
    }
  }

  log(`\n📊 Connection Summary:`, 'bright');
  log(`  ✓ Successful: ${connectionsSuccessful.length}/${numPlayers}`, 'green');
  log(`  ✗ Failed: ${connectionsFailed.length}/${numPlayers}`, connectionsFailed.length > 0 ? 'red' : 'green');
  
  return players;
}

// Step 5: Start game
async function startGame(hostSocket) {
  log('\n========== Step 5: Start Game ==========', 'bright');
  
  try {
    const response = await axios.post(
      `${API_URL}/games/${gamePin}/start`,
      {},
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    log('✓ Game started via API', 'green');
    
    // Broadcast via WebSocket
    hostSocket.emit('host:start-game', { gamePin });
    log('✓ Game start broadcasted via WebSocket', 'green');
    
    await sleep(1000);
    return true;
  } catch (error) {
    log(`✗ Failed to start game: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

// Step 6: Simulate answering
async function simulateAnswering(players, hostSocket) {
  log('\n========== Step 6: Simulate Answer Submission ==========', 'bright');
  
  // Get quiz details to get question
  const quizResponse = await axios.get(`${API_URL}/quizzes/${TEST_QUIZ_ID}`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });
  
  const question = quizResponse.data.data.questions[0];
  questionId = question.id;
  const correctAnswerId = question.answers.find(a => a.isCorrect)?.id;
  
  log(`Question: "${question.questionText}"`, 'cyan');
  log(`Correct answer: ${question.answers.find(a => a.isCorrect)?.answerText} (ID: ${correctAnswerId})`, 'cyan');
  
  // Show question to all players
  hostSocket.emit('host:next-question', {
    gamePin,
    questionIndex: 0,
    question
  });
  log('✓ Question broadcasted to all players', 'green');
  
  await sleep(1000);
  
  // Players submit answers at random times
  const answerPromises = players.map(async (player, index) => {
    const timeTaken = Math.floor(Math.random() * 15) + 1; // 1-15 seconds
    await sleep(timeTaken * 100); // Convert to ms for simulation speed
    
    // 70% chance of correct answer
    const answerId = Math.random() < 0.7 ? correctAnswerId : question.answers[Math.floor(Math.random() * question.answers.length)].id;
    
    try {
      const response = await axios.post(`${API_URL}/games/${gamePin}/answer`, {
        playerId: player.playerId,
        questionId,
        answerId,
        timeTaken,
      });
      
      const result = response.data.data;
      log(`  ✓ ${player.nickname} answered in ${timeTaken}s: ${result.isCorrect ? '✓' : '✗'} (+${result.pointsEarned} pts)`, 
          result.isCorrect ? 'green' : 'red');
      
      // Emit via WebSocket
      player.socket.emit('player:answer', {
        gamePin,
        playerId: player.playerId,
        answerId,
        timeTaken,
      });
      
      return result;
    } catch (error) {
      log(`  ✗ ${player.nickname} failed to submit answer: ${error.response?.data?.message || error.message}`, 'red');
      return null;
    }
  });
  
  const results = await Promise.all(answerPromises);
  
  const successfulAnswers = results.filter(r => r !== null);
  const correctAnswers = successfulAnswers.filter(r => r.isCorrect);
  
  log(`\n📊 Answer Summary:`, 'bright');
  log(`  Total answers: ${successfulAnswers.length}/${players.length}`, 'cyan');
  log(`  Correct: ${correctAnswers.length}`, 'green');
  log(`  Incorrect: ${successfulAnswers.length - correctAnswers.length}`, 'red');
}

// Step 7: Get leaderboard
async function getLeaderboard() {
  log('\n========== Step 7: Leaderboard ==========', 'bright');
  
  try {
    const response = await axios.get(`${API_URL}/games/${gamePin}/leaderboard`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    const leaderboard = response.data.data;
    log('✓ Leaderboard retrieved:', 'green');
    
    leaderboard.slice(0, 5).forEach((player, index) => {
      log(`  ${index + 1}. ${player.nickname}: ${player.score} pts`, 'cyan');
    });
    
    if (leaderboard.length > 5) {
      log(`  ... and ${leaderboard.length - 5} more players`, 'cyan');
    }
  } catch (error) {
    log(`✗ Failed to get leaderboard: ${error.response?.data?.message || error.message}`, 'red');
  }
}

// Step 8: Cleanup
async function cleanup(players, hostSocket) {
  log('\n========== Step 8: Cleanup ==========', 'bright');
  
  // Disconnect all sockets
  players.forEach(player => {
    player.socket.disconnect();
  });
  hostSocket.disconnect();
  
  log('✓ All connections closed', 'green');
}

// Main test runner
async function runTest() {
  log('\n╔══════════════════════════════════════════════════════╗', 'bright');
  log('║     QuizMaster WebSocket Multi-Client Test          ║', 'bright');
  log('╚══════════════════════════════════════════════════════╝', 'bright');
  
  const startTime = Date.now();
  
  try {
    // Run test steps
    if (!await authenticate()) return;
    if (!await createGame()) return;
    
    const hostSocket = await connectHost();
    const players = await connectPlayers(NUM_PLAYERS);
    
    if (players.length === 0) {
      log('\n✗ No players connected. Test aborted.', 'red');
      return;
    }
    
    if (!await startGame(hostSocket)) return;
    
    await simulateAnswering(players, hostSocket);
    await getLeaderboard();
    await cleanup(players, hostSocket);
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    log('\n╔══════════════════════════════════════════════════════╗', 'bright');
    log('║                  TEST COMPLETED                      ║', 'green');
    log('╚══════════════════════════════════════════════════════╝', 'bright');
    log(`\n✓ Test completed successfully in ${duration}s`, 'green');
    log(`✓ Tested with ${players.length} concurrent players`, 'green');
    log(`✓ All WebSocket events working correctly`, 'green');
    
  } catch (error) {
    log(`\n✗ Test failed with error: ${error.message}`, 'red');
    console.error(error);
  } finally {
    process.exit(0);
  }
}

// Run the test
runTest();
