import { useState, useEffect } from 'react';
import { Brain } from 'lucide-react';
import HomePage from '@/pages/HomePage';
import TestPage from '@/pages/TestPage';
import ResultPage from '@/pages/ResultPage';
import AdminPanel from '@/pages/AdminPanel';
import { storage } from '@/utils/storage';
import { calculateResults } from '@/utils/helpers';
import { defaultQuestions } from '@/data/defaultQuestions';
import type { Question, Answers, TestResult, PageType } from '@/types';

function App() {
  const [page, setPage] = useState<PageType>('home');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [results, setResults] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);

  // Load questions on mount
  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async (): Promise<void> => {
    setLoading(true);
    try {
      const savedQuestions = await storage.getQuestions();
      if (savedQuestions && savedQuestions.length > 0) {
        setQuestions(savedQuestions);
      } else {
        setQuestions(defaultQuestions);
        await storage.saveQuestions(defaultQuestions);
      }
    } catch (error) {
      console.error('Error loading questions:', error);
      setQuestions(defaultQuestions);
    } finally {
      setLoading(false);
    }
  };

  // Timer
  useEffect(() => {
    if (testStarted && !testCompleted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && testStarted) {
      handleSubmitTest();
    }
  }, [testStarted, testCompleted, timeLeft]);

  const startTest = (): void => {
    setTestStarted(true);
    setCurrentQuestion(0);
    setAnswers({});
    setTimeLeft(3600);
    setTestCompleted(false);
    setPage('test');
  };

  const handleAnswer = (questionId: number, answerIndex: number): void => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const nextQuestion = (): void => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = (): void => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitTest = async (): Promise<void> => {
    const timeTaken = 3600 - timeLeft;
    const result = calculateResults(questions, answers, timeTaken);

    try {
      await storage.saveResult(result);
      setResults(result);
      setTestCompleted(true);
      setPage('results');
    } catch (error) {
      console.error('Error saving result:', error);
      // Still show results even if save fails
      setResults(result);
      setTestCompleted(true);
      setPage('results');
    }
  };

  const handleBackHome = (): void => {
    setPage('home');
    setTestStarted(false);
    setTestCompleted(false);
    setResults(null);
  };

  const handleUpdateQuestions = async (updatedQuestions: Question[]): Promise<void> => {
    try {
      setQuestions(updatedQuestions);
      await storage.saveQuestions(updatedQuestions);
    } catch (error) {
      console.error('Error updating questions:', error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-16 h-16 mx-auto text-indigo-600 animate-pulse mb-4" />
          <p className="text-gray-600">Memuat aplikasi...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {page === 'home' && (
        <HomePage
          questions={questions}
          onStartTest={startTest}
          onGoToAdmin={() => setPage('admin')}
        />
      )}
      {page === 'test' && (
        <TestPage
          questions={questions}
          currentQuestion={currentQuestion}
          answers={answers}
          timeLeft={timeLeft}
          onAnswer={handleAnswer}
          onNext={nextQuestion}
          onPrev={prevQuestion}
          onSubmit={handleSubmitTest}
        />
      )}
      {page === 'results' && (
        <ResultPage results={results} onBackHome={handleBackHome} />
      )}
      {page === 'admin' && (
        <AdminPanel
          questions={questions}
          onUpdateQuestions={handleUpdateQuestions}
          onBackHome={handleBackHome}
        />
      )}
    </>
  );
}

export default App;