import React from 'react';

export default function Results({ mode, questions, userAnswers, onRetry, onHome }) {
  // Calculate score
  let correctCount = 0;
  const incorrectAnswers = [];

  questions.forEach(q => {
    const userAnswer = userAnswers[q.id];
    if (userAnswer === q.answer) {
      correctCount++;
    } else {
      incorrectAnswers.push({
        question: q,
        userAnswer: userAnswer,
      });
    }
  });

  const total = questions.length;
  const percentage = Math.round((correctCount / total) * 100);

  let evaluation = '';
  let evaluationColor = '';

  if (percentage < 50) {
    evaluation = 'تحتاج إلى مراجعة المنهج';
    evaluationColor = 'text-rose-600';
  } else if (percentage >= 50 && percentage < 70) {
    evaluation = 'مستوى مقبول';
    evaluationColor = 'text-amber-600';
  } else if (percentage >= 70 && percentage < 85) {
    evaluation = 'مستوى جيد';
    evaluationColor = 'text-blue-600';
  } else {
    evaluation = 'ممتاز';
    evaluationColor = 'text-emerald-600';
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col flex-1 gap-8 animate-fade-in py-2">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
        <div className="text-6xl mb-4">{percentage >= 50 ? '🎉' : '📚'}</div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">النتيجة النهائية</h2>
        <div className="text-5xl font-black mb-4 tracking-tighter">
          <span className="text-indigo-600">{correctCount}</span>
          <span className="text-slate-300 text-3xl mx-2">/</span>
          <span className="text-slate-500 text-3xl">{total}</span>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <div className="px-4 py-1.5 rounded-full bg-slate-100 font-semibold text-slate-700">
            {percentage}%
          </div>
          <div className={`px-4 py-1.5 rounded-full bg-opacity-10 font-bold ${evaluationColor} ${evaluationColor.replace('text-', 'bg-')}`}>
            {evaluation}
          </div>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <button 
            onClick={onRetry}
            className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-3 px-6 rounded-xl transition-all"
          >
            إعادة الاختبار
          </button>
          <button 
            onClick={onHome}
            className="flex-1 sm:flex-none bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 font-bold py-3 px-6 rounded-xl transition-all"
          >
            الرئيسية
          </button>
        </div>
      </div>

      {incorrectAnswers.length > 0 && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-rose-50 p-4 border-b border-rose-100">
            <h3 className="font-bold text-rose-800 flex items-center gap-2">
              <span>🔍</span> مراجعة الأخطاء ({incorrectAnswers.length})
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {incorrectAnswers.map((item, idx) => (
              <div key={idx} className="p-4 md:p-6">
                <div className="mb-3 font-medium text-slate-800 leading-relaxed">
                  {idx + 1}. {item.question.text}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl flex items-start gap-2">
                    <span className="mt-0.5">❌</span>
                    <div>
                      <span className="block text-rose-700 font-semibold text-xs mb-1">إجابتك</span>
                      <span className="text-slate-700">
                        {item.userAnswer === undefined || item.userAnswer === null ? 'لم تتم الإجابة' : 
                          (typeof item.userAnswer === 'boolean' ? (item.userAnswer ? 'صح' : 'خطأ') : item.userAnswer)}
                      </span>
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start gap-2">
                    <span className="mt-0.5">✅</span>
                    <div>
                      <span className="block text-emerald-700 font-semibold text-xs mb-1">الإجابة الصحيحة</span>
                      <span className="text-slate-700">
                        {typeof item.question.answer === 'boolean' ? (item.question.answer ? 'صح' : 'خطأ') : item.question.answer}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
