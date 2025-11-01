import React from 'react';
import { Clock, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import type { TestPageProps } from '@/types';

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const TestPage: React.FC<TestPageProps> = ({
  questions,
  currentQuestion,
  answers,
  timeLeft,
  onAnswer,
  onNext,
  onPrev,
  onSubmit,
}) => {
  const q = questions[currentQuestion];
  const selected = answers[q?.id] ?? -1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-700 font-semibold">
            Soal {currentQuestion + 1} / {questions.length}
            <span className="ml-3 text-sm text-indigo-600">Kategori: {q?.category}</span>
          </div>
          <div className="flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg">
            <Clock className="w-5 h-5 mr-2" />
            <span className="font-mono">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-lg text-gray-800 font-medium">{q?.question}</p>
        </div>

        <div className="space-y-3 mb-6">
          {q?.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onAnswer(q.id, i)}
              className={`w-full text-left p-4 border rounded-xl transition-colors flex items-center ${
                selected === i
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-gray-50 hover:bg-indigo-50 border-gray-200'
              }`}
            >
              {selected === i && <CheckCircle className="w-5 h-5 mr-2" />}
              <span className="font-semibold mr-2">{String.fromCharCode(65 + i)}.</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={onPrev}
            disabled={currentQuestion === 0}
            className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Sebelumnya
          </button>
          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={onNext}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center"
            >
              Berikutnya
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          ) : (
            <button
              onClick={onSubmit}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              Selesai & Lihat Hasil
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestPage;