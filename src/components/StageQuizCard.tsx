import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QuizQuestion } from '../types/journey';

interface StageQuizCardProps {
  stageStepNumber: number;
  stageShortTitle: string;
  questions: QuizQuestion[];
  isDetailedMode: boolean;
  forceOpenCounter: number;
  answeredByQuestionId: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetStageQuiz: (questionIds: string[]) => void;
}

export const StageQuizCard: React.FC<StageQuizCardProps> = ({
  stageStepNumber,
  stageShortTitle,
  questions,
  isDetailedMode,
  forceOpenCounter,
  answeredByQuestionId,
  onSelectAnswer,
  onResetStageQuiz,
}) => {
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [isQuizOpen, setIsQuizOpen] = useState(isDetailedMode);
  const [showExplanation, setShowExplanation] = useState(isDetailedMode);

  // Sync with stage change & detailed mode
  useEffect(() => {
    setActiveQuestionIdx(0);
    setIsQuizOpen(isDetailedMode);
    setShowExplanation(isDetailedMode);
  }, [stageStepNumber, isDetailedMode]);

  // Open when user clicks "أسئلة الفقرة" button in top header
  useEffect(() => {
    if (forceOpenCounter > 0) {
      setIsQuizOpen(true);
    }
  }, [forceOpenCounter]);

  if (!questions.length) return null;

  const currentQuestion = questions[activeQuestionIdx] ?? questions[0];
  const selectedOption = answeredByQuestionId[currentQuestion.id];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const answeredCountInStage = questions.filter(
    (q) => answeredByQuestionId[q.id] !== undefined
  ).length;

  const handleRevealCorrect = () => {
    onSelectAnswer(currentQuestion.id, currentQuestion.correctIndex);
    setShowExplanation(true);
  };

  return (
    <section
      id="stage-quiz"
      className="mt-6 rounded-2xl border-2 border-indigo-500/30 dark:border-indigo-400/30 bg-gradient-to-br from-indigo-50/90 via-white to-cyan-50/70 dark:from-slate-900 dark:via-slate-900/95 dark:to-indigo-950/40 shadow-md overflow-hidden"
    >
      {/* Compact Clickable Header Bar (keeps presentation uncluttered until opened) */}
      <div
        onClick={() => setIsQuizOpen((o) => !o)}
        className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-indigo-500/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                اختبر فهمك: {stageShortTitle}
              </h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                {answeredCountInStage}/{questions.length} تم حلها
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white shadow-sm cursor-pointer"
        >
          <span>{isQuizOpen ? 'إخفاء الأسئلة' : `افتح أسئلة الفقرة (${questions.length})`}</span>
          {isQuizOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expandable Quiz Body */}
      {isQuizOpen && (
        <div className="px-5 pb-6 pt-3 border-t border-indigo-200/70 dark:border-indigo-800/50">
          {/* Question Tabs & Reset */}
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              {questions.map((q, idx) => {
                const qAns = answeredByQuestionId[q.id];
                const qDone = qAns !== undefined;
                const qRight = qAns === q.correctIndex;
                const isTabActive = idx === activeQuestionIdx;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setActiveQuestionIdx(idx);
                      setShowExplanation(isDetailedMode);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isTabActive
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                        : qDone
                        ? qRight
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                    }`}
                  >
                    <span>السؤال {idx + 1}</span>
                    {qDone &&
                      (qRight ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      ))}
                  </button>
                );
              })}
            </div>

            {answeredCountInStage > 0 && (
              <button
                type="button"
                onClick={() => onResetStageQuiz(questions.map((q) => q.id))}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800 hover:bg-slate-300/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة</span>
              </button>
            )}
          </div>

          {/* Question Text */}
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
            {currentQuestion.question}
          </p>

          {currentQuestion.codeSnippet && (
            <pre
              dir="ltr"
              className="mt-3 p-3 rounded-xl bg-slate-900 text-cyan-300 border border-slate-700 text-xs sm:text-sm font-mono overflow-x-auto"
            >
              {currentQuestion.codeSnippet}
            </pre>
          )}

          {/* Options Grid */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isRightOption = optIdx === currentQuestion.correctIndex;

              let cardStyle =
                'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 hover:shadow-md text-slate-800 dark:text-slate-100';

              if (isAnswered) {
                if (isRightOption) {
                  cardStyle =
                    'bg-emerald-500/15 border-emerald-500 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/30';
                } else if (isSelected && !isRightOption) {
                  cardStyle =
                    'bg-rose-500/15 border-rose-500 text-rose-950 dark:text-rose-100 ring-2 ring-rose-500/30';
                } else {
                  cardStyle =
                    'bg-slate-100/60 dark:bg-slate-900/50 border-slate-200/60 dark:border-slate-800 text-slate-500 dark:text-slate-500 opacity-75';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => onSelectAnswer(currentQuestion.id, optIdx)}
                  className={`w-full text-right p-3.5 rounded-xl border-2 transition-all flex items-start gap-3 cursor-pointer ${cardStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-extrabold shrink-0 ltr-code ${
                      isAnswered && isRightOption
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isSelected && !isRightOption
                        ? 'bg-rose-600 text-white'
                        : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    {optIdx + 1}
                  </span>
                  <span
                    dir={!/[\u0600-\u06FF←→]/.test(option) ? 'ltr' : 'rtl'}
                    className={`flex-1 text-sm sm:text-base font-semibold leading-snug pt-0.5 ${
                      !/[\u0600-\u06FF←→]/.test(option) ? 'font-mono text-right' : ''
                    }`}
                  >
                    {option}
                  </span>
                  {isAnswered && isRightOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !isRightOption && (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Reveal Button */}
          {!isAnswered && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleRevealCorrect}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>كشف الإجابة الصحيحة</span>
              </button>
            </div>
          )}

          {/* Answer Verdict + Expandable Explanation */}
          {isAnswered && (
            <div
              className={`mt-4 p-3.5 rounded-xl border ${
                isCorrect
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100'
                  : 'bg-amber-500/10 border-amber-500/40 text-amber-950 dark:text-amber-100'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Lightbulb
                    className={`w-5 h-5 shrink-0 ${
                      isCorrect
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  />
                  <span className="font-extrabold text-sm sm:text-base">
                    {isCorrect
                      ? 'إجابة صحيحة! 🎉'
                      : `الإجابة الصحيحة هي الخيار رقم (${currentQuestion.correctIndex + 1})`}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!isDetailedMode && (
                    <button
                      type="button"
                      onClick={() => setShowExplanation((s) => !s)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 cursor-pointer"
                    >
                      <span>{showExplanation ? 'إخفاء التفسير' : 'عرض التفسير'}</span>
                      {showExplanation ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  {activeQuestionIdx < questions.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveQuestionIdx((prev) => prev + 1);
                        setShowExplanation(isDetailedMode);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>السؤال التالي</span>
                    </button>
                  )}
                </div>
              </div>

              {(isDetailedMode || showExplanation) && (
                <p className="text-xs sm:text-sm mt-2.5 pt-2.5 border-t border-current/15 opacity-90 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
