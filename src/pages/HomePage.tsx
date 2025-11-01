import React from 'react';
import { Brain, Clock, ClipboardList, Award, Settings } from 'lucide-react';
import type { HomePageProps } from '@/types';

const HomePage: React.FC<HomePageProps> = ({ 
  questions, 
  onStartTest, 
  onGoToAdmin 
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <Brain className="w-20 h-20 mx-auto text-indigo-600 mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Psikotes & IQ Test
          </h1>
          <p className="text-gray-600">
            Uji kemampuan kognitif Anda dengan {questions.length} soal pilihan ganda
          </p>
        </div>

        <div className="bg-indigo-50 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-indigo-900 mb-3">
            Informasi Test:
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-indigo-600" />
              Durasi: 60 menit
            </li>
            <li className="flex items-center">
              <ClipboardList className="w-5 h-5 mr-2 text-indigo-600" />
              Jumlah soal: {questions.length} pertanyaan
            </li>
            <li className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-indigo-600" />
              Kategori: Logika, Verbal, Numerik, Spasial
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <button
            onClick={onStartTest}
            disabled={questions.length === 0}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Mulai Test
          </button>
          <button
            onClick={onGoToAdmin}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center"
          >
            <Settings className="w-5 h-5 mr-2" />
            Admin Panel
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;