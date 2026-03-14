'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';

interface GameResults {
  gamePin: string;
  quizTitle: string;
  totalQuestions: number;
  totalPlayers: number;
  leaderboard: LeaderboardEntry[];
  duration: number;
}

interface LeaderboardEntry {
  rank: number;
  playerId: number;
  nickname: string;
  score: number;
}

export default function PlayerResultsPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const pin = params.pin as string;
  const playerId = parseInt(searchParams.get('playerId') || '0');
  const nickname = searchParams.get('nickname') || '';

  const [results, setResults] = useState<GameResults | null>(null);
  const [myRank, setMyRank] = useState<LeaderboardEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, [pin, playerId]);

  const loadResults = async () => {
    try {
      const response = await api.get(`/games/${pin}/results`);
      const data = response.data.data as GameResults;
      setResults(data);
      
      // Find player's rank
      const playerEntry = data.leaderboard.find(e => e.playerId === playerId);
      if (playerEntry) {
        setMyRank(playerEntry);
      }
    } catch (error) {
      console.error('Failed to load results:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!results || !myRank) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
          <p className="text-red-600 font-semibold">Results not found</p>
          <button
            onClick={() => router.push('/play')}
            className="mt-4 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Join Another Game
          </button>
        </div>
      </div>
    );
  }

  const isWinner = myRank.rank === 1;
  const isTopThree = myRank.rank <= 3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Player Result */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6 text-center">
          {/* Emoji based on rank */}
          <div className="text-8xl mb-4">
            {myRank.rank === 1 && '🏆'}
            {myRank.rank === 2 && '🥈'}
            {myRank.rank === 3 && '🥉'}
            {myRank.rank > 3 && '🎉'}
          </div>

          {/* Message */}
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isWinner && 'You Won!'}
            {!isWinner && isTopThree && `${myRank.rank}${myRank.rank === 2 ? 'nd' : 'rd'} Place!`}
            {!isTopThree && 'Great Job!'}
          </h2>

          {/* Player Info */}
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
              {nickname[0]?.toUpperCase()}
            </div>
            <p className="text-2xl font-bold text-gray-900">{nickname}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4">
              <div className="text-3xl font-bold text-purple-600">{myRank.rank}</div>
              <div className="text-sm text-gray-600">Rank</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4">
              <div className="text-3xl font-bold text-blue-600">{myRank.score}</div>
              <div className="text-sm text-gray-600">Points</div>
            </div>
          </div>

          <div className="text-gray-600 space-y-1">
            <p className="font-semibold">{results.quizTitle}</p>
            <p className="text-sm">{results.totalQuestions} questions • {results.totalPlayers} players</p>
          </div>
        </div>

        {/* Top 3 */}
        {results.leaderboard.length > 0 && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Top Players</h3>
            <div className="space-y-3">
              {results.leaderboard.slice(0, 5).map((entry) => {
                const isMe = entry.playerId === playerId;
                return (
                  <div
                    key={entry.playerId}
                    className={`flex items-center gap-4 rounded-lg p-4 ${
                      isMe ? 'bg-gradient-to-r from-purple-100 to-blue-100 ring-2 ring-purple-500' : 'bg-gray-50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                      entry.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-500' :
                      entry.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                      entry.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-500' :
                      'bg-gradient-to-br from-purple-500 to-blue-500'
                    }`}>
                      {entry.rank}
                    </div>
                    <div className="flex-1">
                      <div className={`font-semibold ${isMe ? 'text-purple-900' : 'text-gray-900'}`}>
                        {entry.nickname} {isMe && '(You)'}
                      </div>
                    </div>
                    <div className={`text-xl font-bold ${isMe ? 'text-purple-600' : 'text-gray-600'}`}>
                      {entry.score}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action */}
        <button
          onClick={() => router.push('/play')}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-xl hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
        >
          Play Another Game
        </button>
      </div>
    </div>
  );
}
