import React from 'react';

export default function QuestionCard({ question, selectedAnswer, onSelectAnswer }) {
  const isAnswered = selectedAnswer !== null && selectedAnswer !== undefined;
  const isCorrect = isAnswered && selectedAnswer === question.answer;

  const difficultyColors = {
    'سهل': 'bg-emerald-100 text-emerald-800',
    'متوسط': 'bg-amber-100 text-amber-800',
    'صعب': 'bg-rose-100 text-rose-800',
  };

  const OptionButton = ({ value, label }) => {
    let baseStyles = "w-full text-right p-4 rounded-xl border transition-all font-bold flex items-center justify-between text-sm sm:text-base";
    let stateStyles = "border-slate-100 bg-slate-50 hover:border-indigo-300 hover:bg-white text-slate-700 shadow-sm";

    if (isAnswered) {
      if (value === question.answer) {
        stateStyles = "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm";
      } else if (value === selectedAnswer) {
        stateStyles = "border-rose-300 bg-rose-50 text-rose-800";
      } else {
        stateStyles = "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
      }
    } else if (value === selectedAnswer) {
      stateStyles = "border-indigo-500 bg-indigo-50 text-indigo-800 shadow-sm";
    }

    return (
      <button
        onClick={() => !isAnswered && onSelectAnswer(value)}
        disabled={isAnswered}
        className={`${baseStyles} ${stateStyles}`}
      >
        <span>{label}</span>
        {isAnswered && value === question.answer && <span>✅</span>}
        {isAnswered && value === selectedAnswer && value !== question.answer && <span>❌</span>}
      </button>
    );
  };

  return (
    <div className="bg-white p-5 md:p-8 rounded-3xl shadow-sm border border-slate-100 mb-6 relative overflow-hidden">
      <div className="flex justify-between items-start mb-6 gap-2 relative z-10">
        <span className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-widest shrink-0 ${difficultyColors[question.difficulty] || 'bg-slate-100'}`}>
          {question.difficulty}
        </span>
        <span className="text-[10px] uppercase tracking-widest font-bold bg-slate-50 border border-slate-100 text-slate-500 px-3 py-1.5 rounded-lg shrink-0">
          {question.type === 'tf' ? 'صح وخطأ' : 'اختيار من متعدد'}
        </span>
      </div>
      
      <h3 className="text-xl md:text-2xl font-bold font-tajawal text-slate-800 mb-8 leading-relaxed relative z-10">
        {question.text}
      </h3>

      <div className="flex flex-col gap-3 relative z-10">
        {question.type === 'tf' ? (
          <>
            <OptionButton value={true} label="صح" />
            <OptionButton value={false} label="خطأ" />
          </>
        ) : (
          question.options.map((opt, idx) => (
            <OptionButton key={idx} value={opt} label={opt} />
          ))
        )}
      </div>

      {isAnswered && (
        <div className={`mt-6 p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'} animate-fade-in`}>
          <div className="font-bold flex items-center gap-2 mb-1">
            <span>{isCorrect ? '✅ إجابة صحيحة' : '❌ إجابة خاطئة'}</span>
          </div>
          {!isCorrect && (
            <div className="text-sm mt-2 opacity-90">
              <span className="font-semibold">الإجابة الصحيحة هي: </span>
              {typeof question.answer === 'boolean' ? (question.answer ? 'صح' : 'خطأ') : question.answer}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
