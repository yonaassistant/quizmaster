'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/protected-route';
import { api } from '@/lib/api';
import { io, Socket } from 'socket.io-client';

interface Player {
  id: number;
  nickname: string;
  score: number;
}

interface GameState {
  gamePin: string;
  status: 'waiting' | 'active' | 'finished';
  playerCount: number;
  currentQuestionIndex: number;
  quiz: {
    id: number;
    title: string;
    questionCount: number;
  };
}

export default function HostGamePage() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.quizId as string;

  const [gameState, setGameState] = useState<GameState | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    createGame();
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [quizId]);

  const createGame = async () => {
    try {
      const response = await api.post('/games/create', {
        quizId: parseInt(quizId),
        gameMode: 'classic',
        timerEnabled: true,
      });

      const game = response.data.data;
      
      // Fetch full game details
      const gameResponse = await api.get(`/games/${game.gamePin}`);
      setGameState(gameResponse.data.data);

      // Connect to WebSocket
      const ws = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:33215');
      setSocket(ws);

      ws.emit('join-room', { gamePin: game.gamePin, role: 'host' });

      // Listen for players joining
      ws.on('player:joined', (data: { playerId: number; nickname: string }) => {
        console.log('Player joined:', data);
        loadPlayers(game.gamePin);
      });

      ws.on('player:left', (data: { playerId: number; nickname: string }) => {
        console.log('Player left:', data);
        loadPlayers(game.gamePin);
      });

      setLoading(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create game');
      setLoading(false);
    }
  };

  const loadPlayers = async (pin: string) => {
    try {
      const response = await api.get(`/games/${pin}/leaderboard`);
      setPlayers(response.data.data.entries);
    } catch (err) {
      console.error('Failed to load players:', err);
    }
  };

  const startGame = async () => {
    if (!gameState) return;

    try {
      await api.post(`/games/${gameState.gamePin}/start`);
      
      if (socket) {
        socket.emit('host:start-game', { gamePin: gameState.gamePin });
      }

      // Navigate to game screen
      router.push(`/host/${quizId}/game/${gameState.gamePin}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to start game');
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
            <p className="text-xl">Creating game...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !gameState) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500">
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Error</h2>
            <p className="text-gray-600 mb-6">{error || 'Failed to load game'}</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{gameState.quiz.title}</h1>
            <p className="text-gray-600">{gameState.quiz.questionCount} questions</p>
          </div>

          {/* PIN Display */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-8 mb-8 text-center">
            <p className="text-white text-lg mb-2">Game PIN</p>
            <div className="text-white text-7xl font-bold tracking-wider">
              {gameState.gamePin}
            </div>
            <p className="text-white text-sm mt-4 opacity-90">
              Players can join at http://localhost:3000/play
            </p>
          </div>

          {/* Player Count */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Players ({players.length})
              </h3>
              <button
                onClick={() => loadPlayers(gameState.gamePin)}
                className="text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                Refresh
              </button>
            </div>

            {players.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-gray-400 text-5xl mb-3">👥</div>
                <p className="text-gray-500">Waiting for players to join...</p>
                <div className="mt-4 flex items-center justify-center gap-2">
                  <div className="animate-ping w-2 h-2 bg-purple-500 rounded-full"></div>
                  <div className="animate-ping w-2 h-2 bg-purple-500 rounded-full animation-delay-150"></div>
                  <div className="animate-ping w-2 h-2 bg-purple-500 rounded-full animation-delay-300"></div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {players.map((player, index) => (
                  <div
                    key={player.id}
                    className="bg-white rounded-lg p-4 border-2 border-purple-200 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{player.nickname}</p>
                      <p className="text-xs text-gray-500">Ready</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={startGame}
              disabled={players.length === 0}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
            >
              Start Game
            </button>
          </div>

          {players.length === 0 && (
            <p className="text-center text-sm text-gray-500 mt-4">
              You need at least 1 player to start
            </p>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
