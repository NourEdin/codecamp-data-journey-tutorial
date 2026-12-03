import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Globe,
  Laptop,
  Play,
  RotateCcw,
  Server,
  Zap,
} from 'lucide-react';

interface DnsStep {
  title: string;
  nodeName: string;
  queryText: string;
  responseText: string;
  detail: string;
}

const UNCACHED_STEPS: DnsStep[] = [
  {
    title: '1. فحص الذاكرة المؤقتة (Cache)',
    nodeName: 'Browser / OS Cache',
    queryText: 'cs50x.edu = ?',
    responseText: 'Cache Miss ❌ (غير محفوظ)',
    detail: 'يبحث المتصفح ونظام التشغيل في ذاكرتهما المؤقتة أولاً؛ وبما أنها الزيارة الأولى، يرسل طلباً لخادم DNS لدى مزود الإنترنت.',
  },
  {
    title: '2. المحلّل العودي (Recursive Resolver)',
    nodeName: 'ISP / 1.1.1.1',
    queryText: 'ما هو A Record لـ cs50x.edu؟',
    responseText: 'جاري سؤال خوادم DNS العالمية...',
    detail: 'يتولى خادم الـ Recursive Resolver مهمة البحث نيابةً عن جهازك عبر الخوادم الثلاثة الكبرى.',
  },
  {
    title: '3. خادم الجذر (Root ".")',
    nodeName: 'a.root-servers.net',
    queryText: 'أين أجد cs50x.edu؟',
    responseText: 'اسأل خادم نطاقات .edu!',
    detail: 'يوجد 13 مجموعة خوادم جذر حول العالم، وظيفتها توجيه البحث نحو امتداد النطاق الصحيح مثل .com أو .org أو .edu.',
  },
  {
    title: '4. خادم النطاق الأعلى (.edu TLD)',
    nodeName: '.edu Registry',
    queryText: 'من المسؤول عن cs50x.edu؟',
    responseText: 'الخادم المعتمد: ns1.harvard-dns.edu',
    detail: 'خادم .edu يعرف جميع الجامعات المسجلة تحته، فيحيلنا للخادم الرسمي المسؤول عن cs50x.edu.',
  },
  {
    title: '5. الخادم المعتمد (Authoritative)',
    nodeName: 'ns1.harvard-dns.edu',
    queryText: 'ما هو عنوان الـ IP الرسمي؟',
    responseText: '104.16.85.20 ✅ (TTL=3600s)',
    detail: 'وصلنا للإجابة المؤكدة! يعود الرقم 104.16.85.20 إلى المتصفح ويُحفظ في الـ Cache لمدة ساعة.',
  },
];

const CACHED_STEPS: DnsStep[] = [
  {
    title: 'استجابة فورية من الذاكرة المؤقتة ⚡',
    nodeName: 'Local DNS Cache',
    queryText: 'cs50x.edu = ?',
    responseText: 'Cache Hit ✅ -> 104.16.85.20 (1ms)',
    detail: 'لأنك زرت الموقع مؤخراً ولم تنتهِ صلاحية TTL، استخرج المتصفح عنوان الـ IP فوراً دون إرسال أي حزمة عبر الإنترنت!',
  },
];

export const DnsStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [isCachedMode, setIsCachedMode] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;
  const steps = isCachedMode ? CACHED_STEPS : UNCACHED_STEPS;
  const activeStep = steps[Math.min(stepIdx, steps.length - 1)];

  const handleModeSwitch = (cached: boolean) => {
    setIsCachedMode(cached);
    setStepIdx(0);
  };

  return (
    <div className="space-y-4">
      {/* Mode Toggle & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleModeSwitch(false)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              !isCachedMode
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>أول زيارة (Uncached)</span>
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isCachedMode
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>مخزّن مؤقتاً (Cached ⚡)</span>
          </button>
        </div>

        {!isCachedMode && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 cursor-pointer"
              title="إعادة من البداية"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{stepIdx < steps.length - 1 ? `الخطوة التالية (${stepIdx + 1}/${steps.length})` : 'إعادة'}</span>
            </button>
          </div>
        )}
      </div>

      {/* 5-Node Visual Hierarchy */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {[
          { label: '1. Cache', sub: 'جهاز الطالب', icon: Laptop, idx: 0 },
          { label: '2. Resolver', sub: 'مزود الإنترنت', icon: Database, idx: 1 },
          { label: '3. Root (.)', sub: 'خادم الجذر', icon: Globe, idx: 2 },
          { label: '4. TLD (.edu)', sub: 'نطاق التعليم', icon: Server, idx: 3 },
          { label: '5. Authoritative', sub: '104.16.85.20', icon: CheckCircle2, idx: 4 },
        ].map((node) => {
          const isSkippedInCache = isCachedMode && node.idx > 0;
          const isCurrent = !isCachedMode ? stepIdx === node.idx : node.idx === 0;
          const isVisited = !isCachedMode ? stepIdx >= node.idx : node.idx === 0;
          const Icon = node.icon;

          return (
            <button
              key={node.label}
              type="button"
              disabled={isSkippedInCache}
              onClick={() => !isCachedMode && setStepIdx(node.idx)}
              className={`p-3.5 rounded-2xl border-2 text-right transition-all ${
                isSkippedInCache
                  ? 'opacity-30 border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/30 cursor-not-allowed'
                  : isCurrent
                  ? 'border-cyan-500 bg-cyan-500/15 shadow-md scale-[1.03] cursor-pointer animate-pulse-glow'
                  : isVisited
                  ? 'border-emerald-500/40 bg-emerald-500/10 cursor-pointer'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer hover:border-cyan-400'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isCurrent
                    ? 'text-cyan-600 dark:text-cyan-400'
                    : isVisited
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-400'
                }`}
              />
              <p className="mt-2 font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white ltr-code">
                {node.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{node.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Concise Query -> Response Bar + Optional Explanation */}
      <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="font-extrabold text-sm sm:text-base text-cyan-700 dark:text-cyan-300">
            {activeStep.title}
          </h4>

          {!isDetailed && (
            <button
              type="button"
              onClick={() => setLocalExpanded((e) => !e)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <span>{localExpanded ? 'إخفاء الشرح' : 'عرض الشرح'}</span>
              {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-500">السؤال:</span>
            <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
              {activeStep.queryText}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">الجواب:</span>
            <span className="font-bold text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 ltr-code">
              {activeStep.responseText}
            </span>
          </div>
        </div>

        {showDetails && (
          <p className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeStep.detail}
          </p>
        )}
      </div>
    </div>
  );
};
