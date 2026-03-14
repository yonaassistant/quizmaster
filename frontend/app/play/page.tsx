'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function PlayPage() {
  const router = useRouter();
  const [step, setStep] = useState<'pin' | 'nickname'>('pin');
  const [pin, setPin] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (pin.length !== 6) {
      setError('PIN must be 6 digits');
      return;
    }

    setLoading(true);
    try {
      // Check if game exists
      await api.get(`/games/${pin}`);
      setStep('nickname');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Game not found');
    } finally {
      setLoading(false);
    }
  };

  const handleNicknameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!nickname.trim()) {
      setError('Nickname is required');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post(`/games/${pin}/join`, {
        nickname: nickname.trim(),
      });

      const playerId = response.data.data.id;

      // Navigate to game lobby
      router.push(`/play/lobby/${pin}?playerId=${playerId}&nickname=${encodeURIComponent(nickname)}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to join game');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-600 mb-2">QuizMaster</h1>
          <p className="text-gray-600">Join a game!</p>
        </div>

        {step === 'pin' ? (
          <form onSubmit={handlePinSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                Enter Game PIN
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
                className="w-full px-6 py-4 text-center text-4xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none tracking-widest"
                placeholder="000000"
                autoFocus
              />
              <p className="text-center text-sm text-gray-500 mt-2">6-digit PIN from your teacher</p>
            </div>

            <button
              type="submit"
              disabled={loading || pin.length !== 6}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
            >
              {loading ? 'Checking...' : 'Continue'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleNicknameSubmit} className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center mb-6">
              <p className="text-sm text-purple-700">Game PIN: <span className="font-bold text-lg">{pin}</span></p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                Enter Your Nickname
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value.slice(0, 50))}
                maxLength={50}
                className="w-full px-6 py-4 text-center text-2xl font-semibold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                placeholder="Your Name"
                autoFocus
              />
              <p className="text-center text-sm text-gray-500 mt-2">This is how others will see you</p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('pin')}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading || !nickname.trim()}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
              >
                {loading ? 'Joining...' : 'Join Game!'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
