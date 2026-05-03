import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Results from './components/Results';
import EssayQuestions from './components/EssayQuestions';
import { tfQuestions, mcqQuestions, allQuizQuestions, essayQuestions } from './data/questions';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'quiz', 'essay', 'results'
  const [quizMode, setQuizMode] = useState(null); // 'tf', 'mcq', 'all'
  const [quizData, setQuizData] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [globalProgress, setGlobalProgress] = useState(0);

  const calculateProgress = () => {
    const savedTf = JSON.parse(localStorage.getItem('quiz_tf_progress')) || {};
    const savedMcq = JSON.parse(localStorage.getItem('quiz_mcq_progress')) || {};
    const savedEssay = JSON.parse(localStorage.getItem('essay_progress')) || {};
    const completed = Object.keys(savedTf).length + Object.keys(savedMcq).length + Object.keys(savedEssay).length;
    setGlobalProgress(Math.round((completed / 70) * 100));
  };

  useEffect(() => {
    calculateProgress();
    
    // Listen to our custom event or localstorage changes if needed
    window.addEventListener('storage', calculateProgress);
    return () => window.removeEventListener('storage', calculateProgress);
  }, [currentView]); // Re-calculate when view changes to catch progress

  const handleStartQuiz = (mode) => {
    setQuizMode(mode);
    if (mode === 'tf') {
      setQuizData(tfQuestions);
      setCurrentView('quiz');
    } else if (mode === 'mcq') {
      setQuizData(mcqQuestions);
      setCurrentView('quiz');
    } else if (mode === 'all') {
      setQuizData(allQuizQuestions);
      setCurrentView('quiz');
    } else if (mode === 'essay') {
      setCurrentView('essay');
    }
  };

  const handleFinishQuiz = (answers) => {
    setUserAnswers(answers);
    setCurrentView('results');
    calculateProgress();
  };

  const handleHome = () => {
    setCurrentView('home');
    setQuizMode(null);
    setQuizData([]);
    setUserAnswers({});
    calculateProgress();
  };

  const handleRetry = () => {
    setCurrentView('quiz');
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-tajawal p-4 md:p-6 overflow-x-hidden select-none flex flex-col items-center">
      <div className="w-full max-w-4xl flex-1 flex flex-col gap-6">
        <Header progress={globalProgress} />
        
        <main className="flex-1 flex flex-col min-h-0">
          {currentView === 'home' && (
            <Home onStartQuiz={handleStartQuiz} onProgressUpdate={calculateProgress} />
          )}
          
          {currentView === 'quiz' && (
            <Quiz 
              mode={quizMode} 
              questions={quizData} 
              onFinish={handleFinishQuiz} 
              onHome={handleHome} 
            />
          )}
          
          {currentView === 'essay' && (
            <EssayQuestions 
              questions={essayQuestions} 
              onHome={handleHome} 
            />
          )}
          
          {currentView === 'results' && (
            <Results 
              mode={quizMode} 
              questions={quizData} 
              userAnswers={userAnswers} 
              onRetry={handleRetry} 
              onHome={handleHome} 
            />
          )}
        </main>

        <footer className="text-center py-2">
          <p className="text-slate-400 text-[10px] font-medium tracking-widest uppercase">نظام إدارة اختبارات هندسة البرمجيات • 2026</p>
        </footer>
      </div>
    </div>
  );
}
