import React from 'react';
import { Brain, Home } from 'lucide-react';
import type { ResultsPageProps, Category } from '@/types';

const ResultPage: React.FC<ResultsPageProps> = ({ results, onBackHome }) => {
  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <p className="text-gray-700">Tidak ada hasil untuk ditampilkan.</p>
          <button
            onClick={onBackHome}
            className="mt-4 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const categories = Object.keys(results.categoryScores) as Category[];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center mb-6">
          <Brain className="w-16 h-16 mx-auto text-green-600 mb-2" />
          <h1 className="text-3xl font-bold text-gray-800">Hasil Psikotes</h1>
          <p className="text-gray-600">
            Skor total: {results.totalCorrect} / {results.totalQuestions} ({results.totalPercentage}%)
          </p>
          <p className="text-gray-500 text-sm">Waktu pengerjaan: {Math.round(results.timeTaken / 60)} menit</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {categories.map((cat) => {
            const s = results.categoryScores[cat];
            return (
              <div key={cat} className="border rounded-xl p-4">
                <h3 className="font-semibold text-gray-800 mb-2">{cat}</h3>
                <p className="text-gray-700">
                  Benar: {s.correct} / {s.total}
                </p>
                <p className="text-gray-700">Persentase: {s.percentage}%</p>
              </div>
            );
          })}
        </div>

        {results.characteristics.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-green-900 mb-2">Karakteristik yang menonjol</h3>
            <ul className="list-disc ml-6 text-green-800">
              {results.characteristics.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={onBackHome}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg inline-flex items-center"
          >
            <Home className="w-5 h-5 mr-2" />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;