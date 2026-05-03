import React from 'react';

export default function Header({ progress = 0 }) {
  return (
    <header className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl shrink-0">📘</div>
        <div>
          <h1 className="text-sm sm:text-lg font-bold text-slate-800 leading-tight">هندسة المتطلبات البرمجية</h1>
          <p className="text-[10px] sm:text-xs text-slate-500">مرحلة التحليل - تحليل المتطلبات</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-left hidden sm:block">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">التقدم المحرز</p>
          <div className="w-24 md:w-32 h-2 bg-slate-100 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-inner flex shrink-0 items-center justify-center text-slate-600 font-bold text-xs sm:text-sm">
          {progress}%
        </div>
      </div>
    </header>
  );
}
