import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Code, Eye, GitMerge, Paintbrush, Play, Sparkles } from 'lucide-react';

export const BrowserRenderStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [renderStep, setRenderStep] = useState<number>(5);
  const [clapCount, setClapCount] = useState<number>(0);
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;

  const stages = [
    {
      step: 1,
      label: '1. HTML → DOM',
      icon: Code,
      desc: 'يقرأ المتصفح وسوم HTML ويبني شجرة العناصر (DOM Tree) كهيكل نصوص خام بدون ألوان.',
    },
    {
      step: 2,
      label: '2. CSS → CSSOM',
      icon: Paintbrush,
      desc: 'يحمّل المتصفح ملف CSS ويبني شجرة التنسيق (CSSOM) لمعرفة حجم ولون كل عنصر.',
    },
    {
      step: 3,
      label: '3. Render & Layout',
      icon: GitMerge,
      desc: 'يدمج DOM + CSSOM في شجرة العرض (Render Tree) ويحسب أبعاد ومواقع الصناديق (Layout).',
    },
    {
      step: 4,
      label: '4. Paint',
      icon: Eye,
      desc: 'يرسم المتصفح الألوان والخطوط والظلال فعلياً على بكسلات الشاشة.',
    },
    {
      step: 5,
      label: '5. JavaScript',
      icon: Sparkles,
      desc: 'يشغّل محرك JS الكود التفاعلي ويربط الأزرار بالأحداث (جرّب الضغط على الزر بالأسفل!).',
    },
  ];

  const hasCss = renderStep >= 3;
  const isPainted = renderStep >= 4;
  const hasJs = renderStep >= 5;

  return (
    <div className="space-y-4">
      {/* Pipeline Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          {stages.map((s) => {
            const Icon = s.icon;
            const active = renderStep === s.step;
            const done = renderStep > s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setRenderStep(s.step)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                    : done
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="ltr-code">{s.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {!isDetailed && (
            <button
              type="button"
              onClick={() => setLocalExpanded((e) => !e)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <span>{localExpanded ? 'إخفاء الشرح' : 'شرح الخطوة'}</span>
              {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setRenderStep((prev) => (prev < 5 ? prev + 1 : 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{renderStep < 5 ? 'الخطوة التالية' : 'أعد من HTML خام'}</span>
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-semibold">
          {stages[renderStep - 1].desc}
        </div>
      )}

      {/* Split View: DOM/CSSOM Tree vs Live Mini Browser */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-950 p-4 text-xs font-mono text-slate-200 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-cyan-400 font-bold ltr-code">DOM & CSSOM Tree</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 ltr-code">
              Step {renderStep}/5
            </span>
          </div>

          <div dir="ltr" className="space-y-1.5 leading-relaxed">
            <div className="text-emerald-400">document</div>
            <div className="pl-4 text-emerald-300">└── &lt;html lang="ar" dir="rtl"&gt;</div>
            <div className="pl-8 text-slate-300">└── &lt;body&gt;</div>
            <div className="pl-12 text-cyan-300">
              ├── &lt;h1&gt; "<span dir="rtl" className="inline-block">مرحباً يا أحمد في CS50x</span>"{' '}
              {renderStep >= 2 && <span className="text-fuchsia-400">{'{ color: crimson }'}</span>}
            </div>
            <div className="pl-12 text-cyan-300">
              ├── &lt;p&gt; "<span dir="rtl" className="inline-block">درس اليوم: HTML, CSS, JS</span>"
            </div>
            <div className="pl-12 text-amber-300">
              └── &lt;button id="malan-btn"&gt;{' '}
              {hasJs ? (
                <span className="text-emerald-400">[onClick ⚡]</span>
              ) : (
                <span className="text-slate-500">[Static]</span>
              )}
            </div>
          </div>
        </div>

        {/* Simulated Browser Viewport */}
        <div className="rounded-2xl border-2 border-slate-300 dark:border-slate-700 overflow-hidden bg-white text-slate-900 shadow-lg flex flex-col">
          <div className="px-3.5 py-2 bg-slate-200 border-b border-slate-300 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
            <div
              dir="ltr"
              className="px-3 py-0.5 rounded bg-white text-[11px] font-mono text-slate-700 border border-slate-300"
            >
              🔒 https://cs50x.edu/hello
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {isPainted ? 'Loaded ✓' : 'Rendering...'}
            </span>
          </div>

          <div
            className={`flex-1 p-5 transition-all duration-300 ${
              !hasCss
                ? 'bg-white text-black font-serif'
                : renderStep === 3
                ? 'bg-slate-100 border-2 border-dashed border-cyan-500 m-2 rounded-lg'
                : 'bg-gradient-to-br from-rose-950 via-slate-900 to-slate-950 text-white'
            }`}
          >
            {renderStep === 3 && (
              <span className="inline-block mb-2 text-[11px] font-mono px-2 py-0.5 bg-cyan-500 text-slate-950 font-bold rounded ltr-code">
                Layout Wireframe
              </span>
            )}

            <h2
              className={
                !hasCss
                  ? 'text-xl font-bold underline mb-2'
                  : renderStep === 3
                  ? 'text-xl font-bold text-slate-800 border border-dashed border-slate-400 p-2 mb-2'
                  : 'text-xl sm:text-2xl font-extrabold text-rose-400 mb-2'
              }
            >
              مرحباً يا أحمد في CS50x! 🎓
            </h2>

            <p
              className={
                !hasCss
                  ? 'text-sm mb-4'
                  : renderStep === 3
                  ? 'text-sm text-slate-700 border border-dashed border-slate-400 p-2 mb-4'
                  : 'text-sm text-slate-300 mb-4'
              }
            >
              درس اليوم: HTML, CSS, JavaScript
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (hasJs) setClapCount((c) => c + 1);
                }}
                className={
                  !hasCss
                    ? 'border border-black bg-gray-200 text-black px-2 py-1 text-xs'
                    : renderStep === 3
                    ? 'border-2 border-dashed border-slate-500 text-slate-700 px-3 py-1.5 text-xs'
                    : hasJs
                    ? 'px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/30 transition-transform active:scale-95 cursor-pointer'
                    : 'px-4 py-2 rounded-xl bg-slate-700 text-slate-300 font-bold text-xs sm:text-sm opacity-80 cursor-not-allowed'
                }
              >
                {hasJs ? (
                  <span>
                    اضغط لتحية ديفيد مالان <span dir="ltr" className="inline-block font-mono">(This is CS50!)</span> 👋
                  </span>
                ) : (
                  'زر بدون JavaScript بعد'
                )}
              </button>

              {hasJs && clapCount > 0 && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                  DOM تحدّث: {clapCount} تحية! 🎉
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
