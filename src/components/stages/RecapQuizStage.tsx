import React from 'react';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { StageInfo } from '../../types/journey';

interface RecapQuizStageProps {
  stages: StageInfo[];
  answeredByQuestionId: Record<string, number>;
  totalCorrect: number;
  totalQuestions: number;
  onJumpToStage: (idx: number) => void;
}

export const RecapQuizStage: React.FC<RecapQuizStageProps> = ({
  stages,
  answeredByQuestionId,
  totalCorrect,
  totalQuestions,
  onJumpToStage,
}) => {
  const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Scoreboard Hero */}
      <div className="rounded-2xl border-2 border-amber-500/40 bg-gradient-to-l from-amber-500/15 via-cyan-500/10 to-indigo-500/15 p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shrink-0">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              لوحة إنجاز أبطال CS50x
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              مجموع الإجابات الصحيحة في تحديات المراحل حتى الآن (أكمل أسئلة التحدي الختامي بالأسفل لرفع النتيجة!)
            </p>
          </div>
        </div>

        <div className="text-center px-5 py-3 rounded-2xl bg-white/90 dark:bg-slate-950/90 border border-amber-500/30 shrink-0">
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 ltr-code">
            {totalCorrect} / {totalQuestions}
          </div>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            نسبة الدقة: {percentage}%
          </div>
        </div>
      </div>

      {/* End-to-End Interactive Map */}
      <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-cyan-500" />
          <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
            خريطة الرحلة من الألف إلى الياء (اضغط على أي محطة للعودة لمحاكاتها):
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stages.slice(0, 7).map((st, idx) => {
            const stageSolvedCount = st.questions.filter(
              (q) => answeredByQuestionId[q.id] === q.correctIndex
            ).length;
            const allDone =
              st.questions.length > 0 &&
              st.questions.every((q) => answeredByQuestionId[q.id] !== undefined);

            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onJumpToStage(idx)}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 hover:border-cyan-500 text-right transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 rounded-full bg-cyan-600 text-white text-xs font-extrabold flex items-center justify-center">
                    {st.stepNumber}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    {allDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>
                      أسئلة: {stageSolvedCount}/{st.questions.length}
                    </span>
                  </span>
                </div>
                <p className="mt-2 font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                  {st.shortTitle}
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate ltr-code">
                  {st.englishSubtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
