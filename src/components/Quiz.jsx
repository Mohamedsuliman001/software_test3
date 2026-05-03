import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

export default function Quiz({ mode, questions, onFinish, onHome }) {
  const progressKey = `quiz_${mode}_progress`;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      setAnswers(parsed);
      // Auto-advance to the first unanswered question
      const answeredKeys = Object.keys(parsed);
      for (let i = 0; i < questions.length; i++) {
        if (!answeredKeys.includes(questions[i].id)) {
          setCurrentIndex(i);
          return;
        }
      }
      // If all answered, start from beginning
      setCurrentIndex(0);
    }
  }, [questions, progressKey]);

  // Save progress dynamically
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem(progressKey, JSON.stringify(answers));
    }
  }, [answers, progressKey]);

  const handleSelectAnswer = (value) => {
    const currentQ = questions[currentIndex];
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: value
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const currentQuestion = questions[currentIndex];
  // Wait to see if question exists to avoid crashes
  if (!currentQuestion) return null;

  const isAnswered = answers[currentQuestion.id] !== undefined;
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col flex-1 animate-fade-in content-start py-2">
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={onHome}
          className="text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors flex items-center gap-1"
        >
          <span>🏠</span> الرئيسية
        </button>
        <div className="font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg text-sm">
          {mode === 'tf' && 'أسئلة الصح والخطأ'}
          {mode === 'mcq' && 'أسئلة الاختيار من متعدد'}
          {mode === 'all' && 'الاختبار الكامل'}
        </div>
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <QuestionCard 
        question={currentQuestion}
        selectedAnswer={answers[currentQuestion.id]}
        onSelectAnswer={handleSelectAnswer}
      />

      <div className="flex gap-3 mt-6">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-6 py-4 rounded-2xl bg-white border border-slate-200 text-slate-600 font-bold disabled:opacity-50 transition-all hover:bg-slate-50 active:bg-slate-100 flex-1 sm:flex-none text-center"
        >
          السابق
        </button>

        {!isLastQuestion ? (
          <button 
            onClick={handleNext}
            disabled={!isAnswered}
            className={`flex-[2] py-4 rounded-2xl font-bold transition-all shadow-sm ${
              isAnswered 
                ? 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            التالي
          </button>
        ) : (
          <button 
            onClick={() => onFinish(answers)}
            disabled={!isAnswered}
            className={`flex-[2] py-4 rounded-2xl font-bold transition-all shadow-sm focus:ring-4 focus:ring-emerald-200 ${
              isAnswered 
                ? 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            إنهاء الاختبار
          </button>
        )}
      </div>
    </div>
  );
}
