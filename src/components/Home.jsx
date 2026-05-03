import React, { useEffect, useState } from 'react';

export default function Home({ onStartQuiz, onProgressUpdate }) {
  const [stats, setStats] = useState({
    tfCompleted: 0,
    mcqCompleted: 0,
    essayCompleted: 0,
  });

  useEffect(() => {
    // Load existing progress from localStorage
    const savedTf = JSON.parse(localStorage.getItem('quiz_tf_progress')) || {};
    const savedMcq = JSON.parse(localStorage.getItem('quiz_mcq_progress')) || {};
    const savedEssay = JSON.parse(localStorage.getItem('essay_progress')) || {};

    setStats({
      tfCompleted: Object.keys(savedTf).length,
      mcqCompleted: Object.keys(savedMcq).length,
      essayCompleted: Object.keys(savedEssay).length,
    });
  }, []);

  const resetProgress = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في إعادة ضبط التقدم بالكامل؟')) {
      localStorage.removeItem('quiz_tf_progress');
      localStorage.removeItem('quiz_mcq_progress');
      localStorage.removeItem('essay_progress');
      setStats({ tfCompleted: 0, mcqCompleted: 0, essayCompleted: 0 });
      if (onProgressUpdate) onProgressUpdate();
    }
  };

  const totalCompleted = stats.tfCompleted + stats.mcqCompleted + stats.essayCompleted;
  const progressPercent = Math.round((totalCompleted / 70) * 100);

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 min-h-0 animate-fade-in content-start">
      <div className="md:col-span-8 flex flex-col justify-start gap-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 sm:p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
          <div className="relative z-10">
            <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">
              محاضرة التحليل
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 mb-2">
              اختبر نفسك الآن!
            </h2>
            <div className="mb-4 space-y-1">
              <h3 className="text-indigo-100 font-bold text-sm sm:text-base">أسئلة خاصة بالشيت الثالث</h3>
              <p className="text-indigo-200 text-xs sm:text-sm">قام بأعداده المهندس محمد أبوغفة</p>
            </div>
            <p className="text-indigo-100 text-xs sm:text-sm max-w-md leading-relaxed mb-6">
              استعد للاختبار الشامل في هندسة المتطلبات. يغطي هذا الاختبار 70 سؤالاً تشمل الصح والخطأ، الاختيار من متعدد، والأسئلة المقالية.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => onStartQuiz('all')}
                className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl shadow-lg hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
              >
                <span>ابدأ الاختبار الكامل</span>
                <span className="text-lg leading-none">🧠</span>
              </button>
              <button 
                onClick={resetProgress}
                className="bg-indigo-500/30 backdrop-blur-md border border-indigo-400/30 text-white font-bold px-6 py-3 rounded-xl hover:bg-indigo-500/50 transition-colors flex items-center justify-center"
              >
                إعادة ضبط التقدم
              </button>
            </div>
          </div>
          <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute right-10 top-10 w-24 h-24 bg-indigo-400/20 rounded-full blur-2xl"></div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-xl mb-3">✅</div>
            <h3 className="font-bold text-slate-800">صح وخطأ</h3>
            <p className="text-xs text-slate-500 mb-4">{stats.tfCompleted} من 30 سؤال</p>
            <button 
               onClick={() => onStartQuiz('tf')}
               className="w-full py-2 bg-slate-50 text-slate-700 text-sm font-bold rounded-lg border border-slate-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
            >ابدأ</button>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-xl mb-3">📊</div>
            <h3 className="font-bold text-slate-800">اختيار من متعدد</h3>
            <p className="text-xs text-slate-500 mb-4">{stats.mcqCompleted} من 30 سؤال</p>
            <button 
               onClick={() => onStartQuiz('mcq')}
               className="w-full py-2 bg-slate-50 text-slate-700 text-sm font-bold rounded-lg border border-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >ابدأ</button>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center text-xl mb-3">📝</div>
            <h3 className="font-bold text-slate-800">أسئلة مقالية</h3>
            <p className="text-xs text-slate-500 mb-4">{stats.essayCompleted} من 10 أسئلة</p>
            <button 
               onClick={() => onStartQuiz('essay')}
               className="w-full py-2 bg-slate-50 text-slate-700 text-sm font-bold rounded-lg border border-slate-200 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all"
            >ابدأ</button>
          </div>
        </div>
      </div>

      <div className="md:col-span-4 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex-1 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span>إحصائيات المادة</span><span className="text-lg">🔍</span>
          </h3>
          <div className="space-y-4 flex-1">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">إجمالي الأسئلة</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-slate-800">70</span>
                <span className="text-xs text-slate-500 pb-1">سؤالاً متاحاً</span>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">الدرجة النهائية</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-indigo-600">60</span>
                <span className="text-xs text-slate-500 pb-1">نقطة حسابية</span>
              </div>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-1">التقدم الكلي</p>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-black text-emerald-700">{progressPercent}%</span>
                <span className="text-[10px] bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded">مُنجز</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100">
            <div className="flex gap-3 p-3 bg-indigo-50 rounded-xl items-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs shrink-0">💡</div>
              <p className="text-[11px] text-indigo-800 font-medium leading-relaxed pt-1">
                تذكر: الأسئلة المقالية للتدريب الذاتي ولا تدخل ضمن مجموع الدرجات.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
