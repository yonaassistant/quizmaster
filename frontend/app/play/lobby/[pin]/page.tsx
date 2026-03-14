'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { io, Socket } from 'socket.io-client';

export default function PlayerLobbyPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const pin = params.pin as string;
  const playerId = searchParams.get('playerId');
  const nickname = searchParams.get('nickname');

  const [socket, setSocket] = useState<Socket | null>(null);
  const [gameStatus, setGameStatus] = useState<'waiting' | 'active'>('waiting');
  const [playerCount, setPlayerCount] = useState(0);
  const [quizTitle, setQuizTitle] = useState('');

  useEffect(() => {
    if (!playerId || !nickname) {
      router.push('/play');
      return;
    }

    loadGameInfo();
    setupWebSocket();

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [pin, playerId, nickname]);

  const loadGameInfo = async () => {
    try {
      const response = await api.get(`/games/${pin}`);
      const game = response.data.data;
      setQuizTitle(game.quiz.title);
      setPlayerCount(game.playerCount);
      setGameStatus(game.status);
    } catch (error) {
      console.error('Failed to load game:', error);
    }
  };

  const setupWebSocket = () => {
    const ws = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:33215');
    setSocket(ws);

    ws.emit('join-room', { gamePin: pin, role: 'player' });
    ws.emit('player:join', { gamePin: pin, playerId: parseInt(playerId!), nickname });

    // Listen for game start
    ws.on('game:started', () => {
      console.log('Game started!');
      router.push(`/play/game/${pin}?playerId=${playerId}&nickname=${encodeURIComponent(nickname!)}`);
    });

    // Listen for player updates
    ws.on('player:joined', () => {
      loadGameInfo();
    });

    ws.on('player:left', () => {
      loadGameInfo();
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            {nickname?.[0]?.toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{nickname}</h2>
          <p className="text-gray-500 text-sm">You're in!</p>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-6 mb-8">
          <p className="text-white text-sm mb-2">Game PIN</p>
          <div className="text-white text-5xl font-bold tracking-wider mb-4">
            {pin}
          </div>
          <p className="text-white text-lg font-semibold">
            {quizTitle || 'Loading...'}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Waiting for game to start...
          </h3>
          <p className="text-gray-600 mb-4">
            {playerCount} {playerCount === 1 ? 'player' : 'players'} in lobby
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full"></div>
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full animation-delay-100"></div>
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full animation-delay-200"></div>
          </div>
        </div>

        <button
          onClick={() => {
            if (socket) {
              socket.emit('player:leave', { gamePin: pin, playerId: parseInt(playerId!), nickname });
              socket.disconnect();
            }
            router.push('/play');
          }}
          className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
        >
          Leave Game
        </button>
      </div>
    </div>
  );
}
