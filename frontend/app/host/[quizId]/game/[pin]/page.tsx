'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/protected-route';
import { api } from '@/lib/api';
import { io, Socket } from 'socket.io-client';
import { ANSWER_COLORS } from '@quizmaster/shared';

interface Question {
  id: number;
  questionText: string;
  questionType: string;
  timeLimit: number;
  points: number;
  answers: Answer[];
}

interface Answer {
  id: number;
  answerText: string;
  isCorrect: boolean;
  color: 'red' | 'blue' | 'yellow' | 'green';
  orderPosition: number;
}

interface Quiz {
  id: number;
  title: string;
  questions: Question[];
}

interface LeaderboardEntry {
  rank: number;
  playerId: number;
  nickname: string;
  score: number;
}

export default function HostGameScreen() {
  const params = useParams();
  const router = useRouter();
  const pin = params.pin as string;

  const [socket, setSocket] = useState<Socket | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [answerCounts, setAnswerCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGame();
    setupWebSocket();

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [pin]);

  const loadGame = async () => {
    try {
      const response = await api.get(`/games/${pin}`);
      const game = response.data.data;
      
      // Fetch quiz with questions
      const quizResponse = await api.get(`/quizzes/${game.quizId}`);
      setQuiz(quizResponse.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load game:', error);
    }
  };

  const setupWebSocket = () => {
    const ws = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:33215');
    setSocket(ws);

    ws.emit('join-room', { gamePin: pin, role: 'host' });

    ws.on('answer:submitted', (data: { answerId: number }) => {
      setAnswerCounts(prev => ({
        ...prev,
        [data.answerId]: (prev[data.answerId] || 0) + 1
      }));
    });

    ws.on('question:timer', (data: { secondsLeft: number }) => {
      setTimeLeft(data.secondsLeft);
    });

    ws.on('question:end', () => {
      setShowResults(true);
      loadLeaderboard();
    });
  };

  const loadLeaderboard = async () => {
    try {
      const response = await api.get(`/games/${pin}/leaderboard`);
      setLeaderboard(response.data.data.entries);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    }
  };

  const showNextQuestion = async () => {
    if (!quiz) return;

    const nextIndex = currentQuestionIndex + 1;
    
    if (nextIndex >= quiz.questions.length) {
      // End game
      await api.post(`/games/${pin}/end`);
      router.push(`/host/${params.quizId}/results/${pin}`);
      return;
    }

    setCurrentQuestionIndex(nextIndex);
    setShowResults(false);
    setAnswerCounts({});
    setTimeLeft(quiz.questions[nextIndex].timeLimit);

    // Emit next question
    if (socket) {
      socket.emit('host:next-question', {
        gamePin: pin,
        questionIndex: nextIndex,
        question: quiz.questions[nextIndex]
      });
    }

    // Move to next question via API
    await api.post(`/games/${pin}/next-question`);
  };

  const startQuestion = () => {
    if (!quiz) return;
    
    const question = quiz.questions[currentQuestionIndex];
    setTimeLeft(question.timeLimit);
    setShowResults(false);

    if (socket) {
      socket.emit('host:next-question', {
        gamePin: pin,
        questionIndex: currentQuestionIndex,
        question
      });
    }
  };

  useEffect(() => {
    if (!loading && quiz) {
      startQuestion();
    }
  }, [loading, quiz]);

  if (loading || !quiz) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-purple-600">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
            <p className="text-xl">Loading game...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 p-4">
        {!showResults ? (
          // Question Display
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 text-white">
              <div>
                <span className="text-sm opacity-90">Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
              </div>
              <div className="text-3xl font-bold">
                {timeLeft}s
              </div>
              <div>
                <span className="text-sm opacity-90">PIN: {pin}</span>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
                {currentQuestion.questionText}
              </h2>
              <div className="text-center mt-4 text-gray-600">
                {currentQuestion.points} points • {currentQuestion.timeLimit}s
              </div>
            </div>

            {/* Answer Grid */}
            <div className="grid grid-cols-2 gap-4">
              {currentQuestion.answers.map((answer) => {
                const colorHex = ANSWER_COLORS[answer.color];
                const count = answerCounts[answer.id] || 0;
                
                return (
                  <div
                    key={answer.id}
                    className="rounded-xl p-8 text-white text-2xl font-bold flex flex-col items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: colorHex }}
                  >
                    <div className="relative z-10">
                      {answer.answerText}
                    </div>
                    {count > 0 && (
                      <div className="absolute bottom-4 right-4 bg-white bg-opacity-30 rounded-full w-12 h-12 flex items-center justify-center text-lg">
                        {count}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          // Results Display
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Question Results
              </h2>

              {/* Answer Breakdown */}
              <div className="space-y-4 mb-8">
                {currentQuestion.answers.map((answer) => {
                  const count = answerCounts[answer.id] || 0;
                  const colorHex = ANSWER_COLORS[answer.color];
                  
                  return (
                    <div key={answer.id} className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: colorHex }}
                      >
                        {answer.isCorrect && '✓'}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{answer.answerText}</div>
                        <div className="text-sm text-gray-500">{count} players</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Leaderboard */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Leaderboard</h3>
                <div className="space-y-3">
                  {leaderboard.slice(0, 5).map((entry) => (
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
            </div>

            <button
              onClick={showNextQuestion}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-xl hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
            >
              {currentQuestionIndex + 1 < quiz.questions.length ? 'Next Question' : 'Show Final Results'}
            </button>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
