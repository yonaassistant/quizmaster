'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/protected-route';
import { api } from '@/lib/api';
import type { QuestionType } from '@quizmaster/shared';

interface Question {
  id?: number;
  questionText: string;
  questionType: QuestionType;
  timeLimit: number;
  points: number;
  orderPosition: number;
  answers: Answer[];
}

interface Answer {
  id?: number;
  answerText: string;
  isCorrect: boolean;
  color: 'red' | 'blue' | 'yellow' | 'green';
  orderPosition: number;
}

export default function CreateQuizPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addQuestion = () => {
    const newQuestion: Question = {
      questionText: '',
      questionType: 'multiple_choice',
      timeLimit: 20,
      points: 1000,
      orderPosition: questions.length,
      answers: [
        { answerText: '', isCorrect: false, color: 'red', orderPosition: 0 },
        { answerText: '', isCorrect: false, color: 'blue', orderPosition: 1 },
        { answerText: '', isCorrect: false, color: 'yellow', orderPosition: 2 },
        { answerText: '', isCorrect: false, color: 'green', orderPosition: 3 },
      ],
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateAnswer = (qIndex: number, aIndex: number, field: keyof Answer, value: any) => {
    const updated = [...questions];
    updated[qIndex].answers[aIndex] = { ...updated[qIndex].answers[aIndex], [field]: value };
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    const updated = questions.filter((_, i) => i !== index);
    // Re-index
    updated.forEach((q, i) => q.orderPosition = i);
    setQuestions(updated);
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Quiz title is required');
      return;
    }

    if (questions.length === 0) {
      setError('Add at least one question');
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        setError(`Question ${i + 1} is empty`);
        return;
      }
      const hasCorrect = q.answers.some(a => a.isCorrect);
      if (!hasCorrect) {
        setError(`Question ${i + 1} needs at least one correct answer`);
        return;
      }
    }

    setError('');
    setLoading(true);

    try {
      // Create quiz
      const quizResponse = await api.post('/quizzes', {
        title,
        description,
        isPublic: false,
      });

      const quizId = quizResponse.data.data.id;

      // Add questions and answers
      for (const question of questions) {
        const qResponse = await api.post(`/quizzes/${quizId}/questions`, {
          questionText: question.questionText,
          questionType: question.questionType,
          timeLimit: question.timeLimit,
          points: question.points,
          orderPosition: question.orderPosition,
        });

        const questionId = qResponse.data.data.id;

        // Add answers
        for (const answer of question.answers) {
          if (answer.answerText.trim()) {
            await api.post(`/questions/${questionId}/answers`, {
              answerText: answer.answerText,
              isCorrect: answer.isCorrect,
              color: answer.color,
              orderPosition: answer.orderPosition,
            });
          }
        }
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create quiz');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-purple-600">Create New Quiz</h1>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Quiz Details */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quiz Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  placeholder="My Awesome Quiz"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  placeholder="A fun quiz about..."
                />
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {questions.map((question, qIndex) => (
              <div key={qIndex} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Question {qIndex + 1}</h3>
                  <button
                    onClick={() => removeQuestion(qIndex)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text *
                    </label>
                    <input
                      type="text"
                      value={question.questionText}
                      onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      placeholder="What is...?"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time Limit (seconds)
                      </label>
                      <input
                        type="number"
                        value={question.timeLimit}
                        onChange={(e) => updateQuestion(qIndex, 'timeLimit', parseInt(e.target.value))}
                        min={5}
                        max={240}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Points
                      </label>
                      <select
                        value={question.points}
                        onChange={(e) => updateQuestion(qIndex, 'points', parseInt(e.target.value))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      >
                        <option value={0}>No points</option>
                        <option value={1000}>Standard (1000)</option>
                        <option value={2000}>Double (2000)</option>
                      </select>
                    </div>
                  </div>

                  {/* Answers */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Answers
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {question.answers.map((answer, aIndex) => (
                        <div key={aIndex} className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: answer.color === 'red' ? '#E21B3C' : answer.color === 'blue' ? '#1368CE' : answer.color === 'yellow' ? '#FFA602' : '#26890C' }}
                          />
                          <input
                            type="text"
                            value={answer.answerText}
                            onChange={(e) => updateAnswer(qIndex, aIndex, 'answerText', e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                            placeholder={`Answer ${aIndex + 1}`}
                          />
                          <input
                            type="checkbox"
                            checked={answer.isCorrect}
                            onChange={(e) => updateAnswer(qIndex, aIndex, 'isCorrect', e.target.checked)}
                            className="w-5 h-5"
                            title="Correct answer"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Check the box to mark correct answer(s)</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Question Button */}
          <button
            onClick={addQuestion}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-600 transition"
          >
            + Add Question
          </button>

          {/* Submit Button */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Creating...' : 'Create Quiz'}
            </button>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
