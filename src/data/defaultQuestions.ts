import type { Question } from '@/types';

export const defaultQuestions: Question[] = [
  // Logika
  {
    id: 1,
    category: 'Logika',
    question: 'Jika semua A adalah B dan sebagian B adalah C, maka:',
    options: [
      'Semua A adalah C',
      'Sebagian A adalah C',
      'Tidak ada A yang C',
      'Kesimpulan tidak dapat ditentukan'
    ],
    correctAnswer: 1,
    weight: 1,
  },
  {
    id: 2,
    category: 'Logika',
    question: 'Urutan berikutnya: 2, 4, 8, 16, ...',
    options: ['18', '20', '24', '32'],
    correctAnswer: 3,
    weight: 1,
  },

  // Verbal
  {
    id: 3,
    category: 'Verbal',
    question: 'Sinonim dari kata "ekspres" adalah...',
    options: ['cepat', 'lambat', 'tenang', 'diam'],
    correctAnswer: 0,
    weight: 1,
  },
  {
    id: 4,
    category: 'Verbal',
    question: 'Antonim dari kata "stabil" adalah...',
    options: ['kokoh', 'mantap', 'fluktuatif', 'tetap'],
    correctAnswer: 2,
    weight: 1,
  },

  // Numerik
  {
    id: 5,
    category: 'Numerik',
    question: 'Hasil dari 15 × 4 + 10 adalah...',
    options: ['50', '70', '80', '90'],
    correctAnswer: 1,
    weight: 1,
  },
  {
    id: 6,
    category: 'Numerik',
    question: 'Jika x/2 = 6, maka x = ...',
    options: ['6', '10', '12', '14'],
    correctAnswer: 2,
    weight: 1,
  },

  // Spasial
  {
    id: 7,
    category: 'Spasial',
    question: 'Bentuk bayangan cermin dari huruf "F" adalah...',
    options: ['ᖴ', 'Ƒ', '⊥', '⟂'],
    correctAnswer: 1,
    weight: 1,
  },
  {
    id: 8,
    category: 'Spasial',
    question: 'Jika kubus diputar 90° searah jarum jam, posisi sisi atas menjadi...',
    options: ['Tetap di atas', 'Berpindah ke depan', 'Berpindah ke kiri', 'Berpindah ke belakang'],
    correctAnswer: 1,
    weight: 1,
  },
];