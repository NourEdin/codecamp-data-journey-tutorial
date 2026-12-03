import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Maximize2,
  Minimize2,
  MonitorPlay,
  Moon,
  Presentation,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { StageInfo } from '../types/journey';

interface NavbarStepperProps {
  stages: StageInfo[];
  currentIndex: number;
  onSelectStage: (index: number) => void;
  isDetailedMode: boolean;
  onSetDetailedMode: (detailed: boolean) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  showSpeakerNotes: boolean;
  onToggleSpeakerNotes: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  answeredByQuestionId: Record<string, number>;
  totalCorrect: number;
  totalQuestions: number;
  onResetAllQuizzes: () => void;
}

export const NavbarStepper: React.FC<NavbarStepperProps> = ({
  stages,
  currentIndex,
  onSelectStage,
  isDetailedMode,
  onSetDetailedMode,
  isDark,
  onToggleTheme,
  showSpeakerNotes,
  onToggleSpeakerNotes,
  isFullscreen,
  onToggleFullscreen,
  answeredByQuestionId,
  totalCorrect,
  totalQuestions,
  onResetAllQuizzes,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        {/* Top Row: Brand, Mode Switcher & Presenter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b border-slate-200/60 dark:border-slate-800/70">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-extrabold tracking-wider uppercase bg-gradient-to-l from-cyan-500 to-blue-600 text-white shadow-sm ltr-code">
              CS50x
            </span>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
              رحلة البيانات عبر الإنترنت
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Concise vs Detailed View Segmented Toggle */}
            <div
              role="group"
              aria-label="نمط العرض"
              className="inline-flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-300/70 dark:border-slate-800"
            >
              <button
                type="button"
                onClick={() => onSetDetailedMode(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  !isDetailedMode
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>عرض مختصر</span>
              </button>
              <button
                type="button"
                onClick={() => onSetDetailedMode(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  isDetailedMode
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>شرح مفصّل</span>
              </button>
            </div>

            {/* Score Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>
                {totalCorrect}/{totalQuestions}
              </span>
              {Object.keys(answeredByQuestionId).length > 0 && (
                <button
                  type="button"
                  onClick={onResetAllQuizzes}
                  title="إعادة ضبط جميع الأسئلة"
                  className="p-0.5 rounded hover:bg-amber-500/20 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Speaker Notes Toggle */}
            <button
              type="button"
              onClick={onToggleSpeakerNotes}
              title="دليل المحاضر السريع"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                showSpeakerNotes
                  ? 'bg-violet-600 text-white border-violet-500 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-violet-400'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden md:inline">ملاحظات المحاضر</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة للعرض عبر Zoom'}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Bottom Row: Interactive 8-Stage Stepper */}
        <nav aria-label="مراحل الرحلة" className="pt-2 overflow-x-auto">
          <ol className="flex items-center gap-1.5 min-w-max">
            {stages.map((stage, idx) => {
              const isActive = idx === currentIndex;
              const isStageQuizDone =
                stage.questions.length > 0 &&
                stage.questions.every((q) => answeredByQuestionId[q.id] !== undefined);

              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => onSelectStage(idx)}
                    className={`group flex items-center gap-2 px-3 py-1 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-cyan-600 text-white border-cyan-500 shadow-md shadow-cyan-500/20'
                        : isStageQuizDone
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                        : 'bg-slate-100/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border-transparent hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-extrabold ${
                        isActive
                          ? 'bg-white text-cyan-700'
                          : isStageQuizDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isStageQuizDone && !isActive ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        stage.stepNumber
                      )}
                    </span>
                    <span>{stage.shortTitle}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </header>
  );
};
