import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Laptop,
  Lock,
  Play,
  RotateCcw,
  Server,
} from 'lucide-react';

export const TcpHandshakeStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [step, setStep] = useState<number>(3);
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;

  const stepsInfo = [
    {
      status: 'CLOSED',
      desc: 'جهاز الطالب عرف عنوان 104.16.85.20:443 ومستعد لبدء المصافحة الثلاثية.',
    },
    {
      status: 'SYN_SENT',
      desc: 'أرسل المتصفح SYN=1 مع رقم تسلسل مبدئي Seq=100 لطلب فتح قناة اتصال.',
    },
    {
      status: 'SYN_RECEIVED',
      desc: 'ردّ الخادم بـ SYN-ACK مؤكداً الاستلام (Ack=101) ومرسلاً رقمه التسلسلي (Seq=500).',
    },
    {
      status: 'ESTABLISHED ✅',
      desc: 'أرسل المتصفح التأكيد النهائي ACK=1 (Ack=501). القناة الآن جاهزة وموثوقة!',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 flex-wrap">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStep(n)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                step === n
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-cyan-400'
              }`}
            >
              {n === 0 ? 'قبل البدء' : n === 1 ? '1. SYN' : n === 2 ? '2. SYN-ACK' : '3. ACK'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep(0)}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 cursor-pointer"
            title="إعادة من الصفر"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => (s < 3 ? s + 1 : 0))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{step < 3 ? 'الخطوة التالية' : 'إعادة المحاكاة'}</span>
          </button>
        </div>
      </div>

      {/* Visual Sequence Diagram */}
      <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-md">
        {/* Endpoints */}
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <Laptop className="w-7 h-7 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <div>
              <p className="font-extrabold text-sm text-slate-900 dark:text-white">جهاز الطالب</p>
              <p className="text-xs font-mono text-cyan-700 dark:text-cyan-300 ltr-code">
                Port 54321
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 justify-end">
            <div className="text-right">
              <p className="font-extrabold text-sm text-slate-900 dark:text-white">خادم CS50x</p>
              <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300 ltr-code">
                104.16.85.20 : 443
              </p>
            </div>
            <Server className="w-7 h-7 text-indigo-600 dark:text-indigo-400 shrink-0" />
          </div>
        </div>

        {/* 3 Handshake Steps */}
        <div className="py-4 space-y-3">
          <div
            onClick={() => setStep(1)}
            className={`p-3.5 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 transition-all cursor-pointer ${
              step >= 1
                ? 'border-cyan-500/60 bg-cyan-500/10'
                : 'border-dashed border-slate-300 dark:border-slate-800 opacity-35'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm text-cyan-700 dark:text-cyan-300">
              <span>1. SYN (طلب تزامن)</span>
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="px-3 py-1 rounded-lg bg-slate-950 text-cyan-300 font-mono text-xs font-bold ltr-code">
              Seq = 100
            </span>
          </div>

          <div
            onClick={() => setStep(2)}
            className={`p-3.5 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 transition-all cursor-pointer ${
              step >= 2
                ? 'border-amber-500/60 bg-amber-500/10'
                : 'border-dashed border-slate-300 dark:border-slate-800 opacity-35'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm text-amber-700 dark:text-amber-300">
              <ArrowRight className="w-4 h-4" />
              <span>2. SYN + ACK (موافقة وتأكيد)</span>
            </div>
            <span className="px-3 py-1 rounded-lg bg-slate-950 text-amber-300 font-mono text-xs font-bold ltr-code">
              Seq = 500, Ack = 101
            </span>
          </div>

          <div
            onClick={() => setStep(3)}
            className={`p-3.5 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 transition-all cursor-pointer ${
              step >= 3
                ? 'border-emerald-500/60 bg-emerald-500/10'
                : 'border-dashed border-slate-300 dark:border-slate-800 opacity-35'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm text-emerald-700 dark:text-emerald-300">
              <span>3. ACK (القناة جاهزة)</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                <Lock className="w-3 h-3" />
                + TLS
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs font-bold ltr-code">
                Seq = 101, Ack = 501
              </span>
            </div>
          </div>
        </div>

        {/* Status Bar + Optional Detail */}
        <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">حالة القناة:</span>
              <span className="text-xs sm:text-sm font-extrabold font-mono text-cyan-700 dark:text-cyan-300 ltr-code">
                {stepsInfo[step].status}
              </span>
            </div>

            {!isDetailed && (
              <button
                type="button"
                onClick={() => setLocalExpanded((e) => !e)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>{localExpanded ? 'إخفاء الشرح' : 'شرح الخطوة'}</span>
                {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {showDetails && (
            <p className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {stepsInfo[step].desc}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
