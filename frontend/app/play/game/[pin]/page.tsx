'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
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
  color: 'red' | 'blue' | 'yellow' | 'green';
  orderPosition: number;
}

export default function PlayerGameScreen() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const pin = params.pin as string;
  const playerId = parseInt(searchParams.get('playerId') || '0');
  const nickname = searchParams.get('nickname') || '';

  const [socket, setSocket] = useState<Socket | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerResult, setAnswerResult] = useState<{ isCorrect: boolean; pointsEarned: number } | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [showWaiting, setShowWaiting] = useState(true);
  const [gameEnded, setGameEnded] = useState(false);
  const [answerStartTime, setAnswerStartTime] = useState(0);

  useEffect(() => {
    if (!playerId || !nickname) {
      router.push('/play');
      return;
    }

    setupWebSocket();

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [pin, playerId, nickname]);

  const setupWebSocket = () => {
    const ws = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:33215');
    setSocket(ws);

    ws.emit('join-room', { gamePin: pin, role: 'player' });

    ws.on('question:show', (data: { question: Question }) => {
      console.log('Question received:', data);
      setCurrentQuestion(data.question);
      setTimeLeft(data.question.timeLimit);
      setSelectedAnswer(null);
      setAnswerResult(null);
      setShowWaiting(false);
      setAnswerStartTime(Date.now());
    });

    ws.on('question:timer', (data: { secondsLeft: number }) => {
      setTimeLeft(data.secondsLeft);
    });

    ws.on('question:end', () => {
      setShowWaiting(true);
    });

    ws.on('game:ended', () => {
      setGameEnded(true);
      router.push(`/play/results/${pin}?playerId=${playerId}&nickname=${encodeURIComponent(nickname)}`);
    });
  };

  const submitAnswer = async (answerId: number) => {
    if (selectedAnswer !== null || !currentQuestion) return;

    setSelectedAnswer(answerId);
    
    const timeTaken = Date.now() - answerStartTime;

    try {
      const response = await api.post(`/games/${pin}/answer`, {
        playerId,
        questionId: currentQuestion.id,
        answerId,
        timeTaken,
      });

      const result = response.data.data;
      setAnswerResult(result);
      setTotalScore(prev => prev + result.pointsEarned);

      if (socket) {
        socket.emit('player:answer', {
          gamePin: pin,
          playerId,
          answerId,
          timeTaken,
        });
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
  };

  if (gameEnded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Game Over!</h2>
          <p className="text-gray-600">Redirecting to results...</p>
        </div>
      </div>
    );
  }

  if (showWaiting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            {nickname[0]?.toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{nickname}</h2>
          <div className="text-6xl my-6">⏳</div>
          <p className="text-gray-600 text-lg">Wait for next question...</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full"></div>
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full animation-delay-100"></div>
            <div className="animate-bounce w-3 h-3 bg-purple-500 rounded-full animation-delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center p-4">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading question...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex flex-col">
      {/* Header */}
      <div className="p-4 text-white flex justify-between items-center">
        <span className="font-semibold">{nickname}</span>
        <span className="text-2xl font-bold">{timeLeft}s</span>
      </div>

      {/* Question Text (on player device) */}
      <div className="px-4 mb-6">
        <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            {currentQuestion.questionText}
          </h2>
        </div>
      </div>

      {/* Answer Buttons */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-4">
        {currentQuestion.answers.map((answer) => {
          const colorHex = ANSWER_COLORS[answer.color];
          const isSelected = selectedAnswer === answer.id;
          const showResult = answerResult !== null;
          
          return (
            <button
              key={answer.id}
              onClick={() => submitAnswer(answer.id)}
              disabled={selectedAnswer !== null}
              className={`
                rounded-2xl p-6 text-white text-xl md:text-2xl font-bold 
                flex items-center justify-center relative overflow-hidden
                transition-all duration-300
                ${isSelected ? 'ring-8 ring-white scale-105' : ''}
                ${!isSelected && selectedAnswer !== null ? 'opacity-50' : ''}
                active:scale-95
                disabled:cursor-not-allowed
              `}
              style={{ backgroundColor: colorHex }}
            >
              <span className="relative z-10">{answer.answerText}</span>
              
              {showResult && isSelected && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                  <div className="text-6xl">
                    {answerResult.isCorrect ? '✓' : '✗'}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Result Display */}
      {answerResult && (
        <div className="p-4 bg-white">
          <div className="max-w-md mx-auto text-center">
            <div className={`text-4xl font-bold mb-2 ${answerResult.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {answerResult.isCorrect ? '🎉 Correct!' : '😔 Incorrect'}
            </div>
            <div className="text-2xl font-bold text-purple-600">
              +{answerResult.pointsEarned} points
            </div>
            <div className="text-gray-600 mt-2">
              Total Score: {totalScore}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
