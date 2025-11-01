import type { Question, Answers, TestResult, CategoryScores, Category } from '@/types';

const characteristicsByCategory: Record<Category, string[]> = {
  Logika: [
    'Berpikir sistematis',
    'Analitis dalam memecahkan masalah',
    'Cepat menemukan pola'
  ],
  Verbal: [
    'Komunikasi efektif',
    'Pemahaman bahasa yang baik',
    'Kosa kata kaya'
  ],
  Numerik: [
    'Ketelitian angka tinggi',
    'Pemrosesan data numerik cepat',
    'Mahir perhitungan'
  ],
  Spasial: [
    'Visualisasi ruang yang kuat',
    'Orientasi bentuk dan arah baik',
    'Mengenali pola visual dengan cepat'
  ],
};

export function calculateResults(
  questions: Question[],
  answers: Answers,
  timeTaken: number
): TestResult {
  const totalQuestions = questions.length;

  // Hitung per kategori
  const categoryScores: CategoryScores = {};
  let totalCorrect = 0;

  for (const q of questions) {
    const userAnswer = answers[q.id];
    const isCorrect = userAnswer === q.correctAnswer;
    if (!categoryScores[q.category]) {
      categoryScores[q.category] = { correct: 0, total: 0, percentage: 0 };
    }
    categoryScores[q.category].total += 1;
    if (isCorrect) {
      categoryScores[q.category].correct += 1;
      totalCorrect += 1;
    }
  }

  // Persentase per kategori
  for (const cat of Object.keys(categoryScores)) {
    const s = categoryScores[cat];
    s.percentage = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
  }

  const totalPercentage = totalQuestions > 0
    ? Math.round((totalCorrect / totalQuestions) * 100)
    : 0;

  // Karakteristik: ambil kategori dengan skor >= 60%
  const characteristics: string[] = [];
  (Object.keys(categoryScores) as Category[])
    .sort((a, b) => categoryScores[b].percentage - categoryScores[a].percentage)
    .forEach((cat) => {
      const pct = categoryScores[cat].percentage;
      if (pct >= 60) {
        characteristics.push(...characteristicsByCategory[cat].slice(0, 2));
      }
    });

  const result: TestResult = {
    timestamp: new Date().toISOString(),
    totalQuestions,
    totalCorrect,
    totalPercentage,
    categoryScores,
    timeTaken,
    characteristics,
  };

  return result;
}