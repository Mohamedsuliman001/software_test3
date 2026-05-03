import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';

export default function EssayQuestions({ questions, onHome }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showPoints, setShowPoints] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('essay_progress');
    if (saved) {
      setAnswers(JSON.parse(saved));
    }
  }, []);

  const saveAnswer = (text) => {
    const newAnswers = { ...answers, [questions[currentIndex].id]: text };
    setAnswers(newAnswers);
    localStorage.setItem('essay_progress', JSON.stringify(newAnswers));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(curr => curr + 1);
      setShowPoints(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(curr => curr - 1);
      setShowPoints(false);
    }
  };

  const currentQuestion = questions[currentIndex];
  const difficultyColors = {
    'سهل': 'bg-emerald-100 text-emerald-800',
    'متوسط': 'bg-amber-100 text-amber-800',
    'صعب': 'bg-rose-100 text-rose-800',
  };

  if (!currentQuestion) return null;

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
          أسئلة مقالية للتدريب
        </div>
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <div className="bg-white p-5 md:p-8 rounded-3xl shadow-sm border border-slate-200 mb-6">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${difficultyColors[currentQuestion.difficulty] || 'bg-slate-100'}`}>
            {currentQuestion.difficulty}
          </span>
          <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-medium">
            سؤال مقالي
          </span>
        </div>

        <h3 className="text-lg md:text-xl font-bold font-tajawal text-slate-800 mb-6 leading-relaxed">
          {currentQuestion.text}
        </h3>

        <textarea
          className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 min-h-[160px] resize-y focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all font-tajawal text-slate-700 mb-4"
          placeholder="اكتب إجابتك هنا للتدريب الذاتي..."
          value={answers[currentQuestion.id] || ''}
          onChange={(e) => saveAnswer(e.target.value)}
        ></textarea>

        {!showPoints ? (
          <button
            onClick={() => setShowPoints(true)}
            className="w-full py-4 rounded-xl border-2 border-dashed border-indigo-200 text-indigo-600 font-bold hover:bg-indigo-50 hover:border-indigo-300 transition-all active:bg-indigo-100"
          >
            عرض محاور الإجابة 💡
          </button>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 animate-fade-in">
            <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
              <span>✅</span> محاور الإجابة النموذجية:
            </h4>
            <ul className="list-disc list-inside text-emerald-900 space-y-2 font-medium">
              {currentQuestion.points.map((point, idx) => (
                <li key={idx} className="leading-relaxed">{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-6 py-4 rounded-2xl bg-white border border-slate-200 text-slate-600 font-bold disabled:opacity-50 transition-all hover:bg-slate-50 active:bg-slate-100 flex-1 sm:flex-none text-center"
        >
          السابق
        </button>

        <button 
          onClick={currentIndex === questions.length - 1 ? onHome : handleNext}
          className="flex-[2] py-4 rounded-2xl font-bold transition-all shadow-sm bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white"
        >
          {currentIndex === questions.length - 1 ? 'إنهاء التدريب' : 'التالي'}
        </button>
      </div>
    </div>
  );
}
