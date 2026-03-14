'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/protected-route';
import { api } from '@/lib/api';

interface GameResults {
  gamePin: string;
  quizTitle: string;
  totalQuestions: number;
  totalPlayers: number;
  leaderboard: LeaderboardEntry[];
  startedAt: string;
  endedAt: string;
  duration: number;
}

interface LeaderboardEntry {
  rank: number;
  playerId: number;
  nickname: string;
  score: number;
}

export default function HostResultsPage() {
  const params = useParams();
  const router = useRouter();
  const pin = params.pin as string;

  const [results, setResults] = useState<GameResults | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, [pin]);

  const loadResults = async () => {
    try {
      const response = await api.get(`/games/${pin}/results`);
      setResults(response.data.data);
    } catch (error) {
      console.error('Failed to load results:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
            <p className="text-xl">Loading results...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!results) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500">
          <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
            <p className="text-red-600 font-semibold">Failed to load results</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="mt-4 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const topThree = results.leaderboard.slice(0, 3);
  const restOfPlayers = results.leaderboard.slice(3);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 text-white">
            <div className="text-6xl mb-4">🏆</div>
            <h1 className="text-4xl font-bold mb-2">Game Over!</h1>
            <p className="text-xl opacity-90">{results.quizTitle}</p>
            <div className="mt-4 space-y-1 text-sm opacity-75">
              <p>{results.totalPlayers} players • {results.totalQuestions} questions</p>
              <p>Duration: {Math.floor(results.duration / 60)}:{(results.duration % 60).toString().padStart(2, '0')}</p>
            </div>
          </div>

          {/* Podium (Top 3) */}
          {topThree.length > 0 && (
            <div className="mb-8">
              <div className="flex items-end justify-center gap-4 mb-8">
                {/* 2nd Place */}
                {topThree[1] && (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-2">
                      {topThree[1].nickname[0]?.toUpperCase()}
                    </div>
                    <div className="text-white text-lg font-semibold mb-2">{topThree[1].nickname}</div>
                    <div className="bg-gradient-to-br from-gray-300 to-gray-400 text-white px-6 py-8 rounded-t-2xl w-32 flex flex-col items-center">
                      <div className="text-3xl font-bold mb-1">2</div>
                      <div className="text-xl font-bold">{topThree[1].score}</div>
                    </div>
                  </div>
                )}

                {/* 1st Place */}
                <div className="flex flex-col items-center">
                  <div className="text-4xl mb-2">👑</div>
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-2 ring-4 ring-yellow-300">
                    {topThree[0].nickname[0]?.toUpperCase()}
                  </div>
                  <div className="text-white text-xl font-bold mb-2">{topThree[0].nickname}</div>
                  <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-white px-6 py-12 rounded-t-2xl w-36 flex flex-col items-center">
                    <div className="text-4xl font-bold mb-1">1</div>
                    <div className="text-2xl font-bold">{topThree[0].score}</div>
                  </div>
                </div>

                {/* 3rd Place */}
                {topThree[2] && (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-2">
                      {topThree[2].nickname[0]?.toUpperCase()}
                    </div>
                    <div className="text-white text-lg font-semibold mb-2">{topThree[2].nickname}</div>
                    <div className="bg-gradient-to-br from-orange-400 to-orange-500 text-white px-6 py-6 rounded-t-2xl w-32 flex flex-col items-center">
                      <div className="text-3xl font-bold mb-1">3</div>
                      <div className="text-xl font-bold">{topThree[2].score}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Rest of Leaderboard */}
          {restOfPlayers.length > 0 && (
            <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Full Leaderboard</h3>
              <div className="space-y-2">
                {restOfPlayers.map((entry) => (
                  <div key={entry.playerId} className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {entry.rank}
                    </div>
                    <div className="flex-1 font-semibold text-gray-900">
                      {entry.nickname}
                    </div>
                    <div className="text-purple-600 font-bold text-xl">
                      {entry.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 bg-white text-purple-600 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition shadow-lg"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
