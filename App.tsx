
import React, { useState, useEffect, useCallback } from 'react';
import { questions } from './questions';
import { QuizStatus, QuizState } from './types';
import { Sun, Moon, Clock, User, Award, CheckCircle, XCircle, ArrowLeft, ArrowRight, Play } from 'lucide-react';

const TIMER_DURATION = 40 * 60; // 40 minutes in seconds

const App: React.FC = () => {
  const [state, setState] = useState<QuizState>({
    studentName: '',
    currentQuestionIndex: 0,
    score: 0,
    timeLeft: TIMER_DURATION,
    status: 'idle',
    answers: Array(questions.length).fill(null),
    isDarkMode: false,
  });

  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  // Dark Mode toggle
  useEffect(() => {
    if (state.isDarkMode) {
      document.body.classList.add('bg-slate-900');
      document.body.classList.remove('bg-gray-50');
    } else {
      document.body.classList.add('bg-gray-50');
      document.body.classList.remove('bg-slate-900');
    }
  }, [state.isDarkMode]);

  // Timer logic
  useEffect(() => {
    let timer: any;
    if (state.status === 'running' && state.timeLeft > 0) {
      timer = setInterval(() => {
        setState(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
      }, 1000);
    } else if (state.timeLeft === 0) {
      setState(prev => ({ ...prev, status: 'finished' }));
    }
    return () => clearInterval(timer);
  }, [state.status, state.timeLeft]);

  const handleStart = () => {
    if (state.studentName.trim() === '') {
      alert('من فضلك أدخل اسمك أولاً');
      return;
    }
    setState(prev => ({ ...prev, status: 'running' }));
  };

  const handleAnswer = (option: string) => {
    const currentQ = questions[state.currentQuestionIndex];
    const isCorrect = option === currentQ.correctAnswer;
    
    setLastAnswerCorrect(isCorrect);
    setShowFeedback(true);

    const newAnswers = [...state.answers];
    newAnswers[state.currentQuestionIndex] = option;

    setState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: newAnswers
    }));

    // Auto-advance after 1.5 seconds
    setTimeout(() => {
      setShowFeedback(false);
      if (state.currentQuestionIndex < questions.length - 1) {
        setState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
      } else {
        setState(prev => ({ ...prev, status: 'finished' }));
      }
    }, 1200);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progress = ((state.currentQuestionIndex) / questions.length) * 100;

  if (state.status === 'idle') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${state.isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-gray-50 text-slate-900'}`}>
        <div className="absolute top-4 right-4 flex items-center gap-2">
            <button 
                onClick={() => setState(p => ({...p, isDarkMode: !p.isDarkMode}))}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
                {state.isDarkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-slate-700" />}
            </button>
        </div>
        <div className={`max-w-md w-full rounded-2xl shadow-2xl p-8 transform transition-all duration-500 hover:scale-105 ${state.isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="text-center mb-8">
            <h2 className="text-sm font-bold text-indigo-500 mb-2">إعداد م / أحمد السقا</h2>
            <h1 className="text-3xl font-extrabold mb-4">اختبار توفاس التجريبي</h1>
            <p className="text-gray-500 dark:text-gray-400">تحدَّ مهاراتك في البرمجة والمنطق البرمجي مع هذا الاختبار الاحترافي.</p>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <User className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="أدخل اسمك بالكامل"
                value={state.studentName}
                onChange={(e) => setState(prev => ({ ...prev, studentName: e.target.value }))}
                className={`w-full pr-10 py-3 rounded-xl border-2 transition-all outline-none focus:ring-2 focus:ring-indigo-400 ${
                  state.isDarkMode 
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-500' 
                  : 'bg-gray-50 border-gray-200 text-slate-900'
                }`}
              />
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-indigo-50 dark:bg-slate-700 border border-indigo-100 dark:border-slate-600">
              <Clock className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-semibold">مدة الاختبار: 40 دقيقة</span>
            </div>

            <button
              onClick={handleStart}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all flex items-center justify-center gap-2 group"
            >
              <Play className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
              ابدأ الاختبار الآن
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state.status === 'finished') {
    const percentage = (state.score / questions.length) * 100;
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${state.isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-gray-50 text-slate-900'}`}>
        <div className={`max-w-2xl w-full rounded-2xl shadow-2xl p-10 text-center ${state.isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <Award className="w-12 h-12 text-green-500" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold mb-4">انتهى الاختبار بنجاح!</h1>
          <p className="text-xl mb-6 font-semibold text-gray-600 dark:text-gray-300">أداء رائع، يا {state.studentName}!</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className={`p-6 rounded-2xl ${state.isDarkMode ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <span className="block text-sm text-gray-400 mb-1">الدرجة النهائية</span>
              <span className="text-3xl font-bold">{state.score} / {questions.length}</span>
            </div>
            <div className={`p-6 rounded-2xl ${state.isDarkMode ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <span className="block text-sm text-gray-400 mb-1">النسبة المئوية</span>
              <span className="text-3xl font-bold">{Math.round(percentage)}%</span>
            </div>
          </div>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl mb-8 border border-indigo-100 dark:border-indigo-800">
            <p className="text-indigo-600 dark:text-indigo-400 font-bold text-lg mb-2">رسالة تحفيزية:</p>
            <p className="text-xl italic text-slate-700 dark:text-slate-200">
              "النجاح ليس بمجرد الحصول على درجات، بل بالاستمرار في التعلم وتطوير الذات."
            </p>
            <p className="mt-4 text-2xl font-extrabold text-pink-500 animate-pulse">
                مستر أحمد السقا بيحبكم ❤️
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
          >
            إعادة الاختبار
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[state.currentQuestionIndex];

  return (
    <div className={`min-h-screen ${state.isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-gray-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 p-4 shadow-md ${state.isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <h2 className="text-xs font-bold text-indigo-500">إعداد م / أحمد السقا</h2>
              <h1 className="text-lg font-extrabold">اختبار توفاس التجريبي</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold ${state.timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-indigo-500'}`}>
              <Clock className="w-5 h-5" />
              {formatTime(state.timeLeft)}
            </div>
            <button 
                onClick={() => setState(p => ({...p, isDarkMode: !p.isDarkMode}))}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
                {state.isDarkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 absolute bottom-0 left-0">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-8 pt-10">
        <div className={`rounded-3xl shadow-xl overflow-hidden ${state.isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
          {/* Question Header */}
          <div className="p-6 border-b border-gray-100 dark:border-slate-700">
            <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 text-sm font-bold mb-4">
              السؤال {state.currentQuestionIndex + 1} من {questions.length}
            </span>
            <h3 className="text-xl font-bold leading-relaxed">{currentQuestion.text}</h3>
          </div>

          {/* Code Block - LTR */}
          <div className="p-6 bg-slate-100 dark:bg-slate-900" dir="ltr">
            <pre className="code-font text-sm sm:text-base whitespace-pre-wrap text-blue-600 dark:text-blue-400 overflow-x-auto">
              {currentQuestion.code}
            </pre>
          </div>

          {/* Options Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  disabled={showFeedback}
                  onClick={() => handleAnswer(option)}
                  className={`
                    p-6 text-right rounded-2xl border-2 font-bold transition-all transform active:scale-95
                    ${state.isDarkMode 
                      ? 'border-slate-700 hover:border-indigo-500 bg-slate-700' 
                      : 'border-gray-100 hover:border-indigo-400 bg-gray-50'}
                    ${showFeedback && option === currentQuestion.correctAnswer ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-600' : ''}
                    ${showFeedback && option !== currentQuestion.correctAnswer && state.answers[state.currentQuestionIndex] === option ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-600' : ''}
                    ${!showFeedback ? 'hover:shadow-lg' : 'opacity-70 cursor-not-allowed'}
                  `}
                >
                  <span className="ml-2 text-indigo-500 opacity-50">{String.fromCharCode(65 + idx)})</span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feedback Message */}
        {showFeedback && (
          <div className={`mt-6 p-4 rounded-xl flex items-center gap-3 animate-bounce ${lastAnswerCorrect ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
            {lastAnswerCorrect ? (
              <>
                <CheckCircle className="w-6 h-6" />
                <span className="font-bold">إجابة صحيحة! أحسنت يا بطل.</span>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6" />
                <span className="font-bold">إجابة خاطئة. الإجابة الصحيحة هي: {currentQuestion.correctAnswer}</span>
              </>
            )}
          </div>
        )}

        <div className="mt-8 text-center text-gray-400 text-sm">
            نظام اختبارات "توفاس" المطور لمصلحة طلاب المستر أحمد السقا
        </div>
      </main>
    </div>
  );
};

export default App;
