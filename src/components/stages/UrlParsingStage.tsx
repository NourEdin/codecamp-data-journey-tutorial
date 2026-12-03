import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CornerDownLeft,
  FolderOpen,
  Globe,
  HelpCircle,
  Lock,
  Server,
  Unlock,
} from 'lucide-react';

interface PresetUrl {
  label: string;
  url: string;
  protocol: string;
  domain: string;
  port: string;
  path: string;
  query: string;
  isSecure: boolean;
}

const PRESET_URLS: PresetUrl[] = [
  {
    label: 'صفحة CS50x',
    url: 'https://cs50x.edu/hello?student=ahmed',
    protocol: 'https',
    domain: 'cs50x.edu',
    port: '443',
    path: '/hello',
    query: '?student=ahmed',
    isSecure: true,
  },
  {
    label: 'رفع الواجب',
    url: 'https://submit.cs50.io/courses/cs50x',
    protocol: 'https',
    domain: 'submit.cs50.io',
    port: '443',
    path: '/courses/cs50x',
    query: 'لا يوجد',
    isSecure: true,
  },
  {
    label: 'خادم Flask محلي',
    url: 'http://localhost:5000/login?next=dashboard',
    protocol: 'http',
    domain: 'localhost',
    port: '5000',
    path: '/login',
    query: '?next=dashboard',
    isSecure: false,
  },
];

function parseCustomUrl(raw: string): PresetUrl {
  let formatted = raw.trim();
  if (!/^https?:\/\//i.test(formatted)) {
    formatted = 'https://' + formatted;
  }
  try {
    const u = new URL(formatted);
    const isSecure = u.protocol === 'https:';
    const defaultPort = isSecure ? '443' : '80';
    return {
      label: 'رابط مخصص',
      url: formatted,
      protocol: u.protocol.replace(':', ''),
      domain: u.hostname || 'cs50x.edu',
      port: u.port || defaultPort,
      path: u.pathname || '/',
      query: u.search || 'لا يوجد',
      isSecure,
    };
  } catch {
    return PRESET_URLS[0];
  }
}

export const UrlParsingStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [inputVal, setInputVal] = useState(PRESET_URLS[0].url);
  const [parsed, setParsed] = useState<PresetUrl>(PRESET_URLS[0]);
  const [selectedPart, setSelectedPart] = useState<'protocol' | 'domain' | 'path' | 'query'>('protocol');
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;

  const handleApplyUrl = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setParsed(parseCustomUrl(inputVal));
  };

  const selectPreset = (preset: PresetUrl) => {
    setInputVal(preset.url);
    setParsed(preset);
  };

  const partExplanations = {
    protocol: {
      title: 'البروتوكول (Protocol)',
      shortRole: parsed.isSecure ? `اتصال مشفر آمن (Port ${parsed.port})` : `اتصال غير مشفر (Port ${parsed.port})`,
      badge: parsed.protocol + '://',
      color: 'text-emerald-600 dark:text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
      desc: parsed.isSecure
        ? 'يستخدم HTTPS المشفر؛ أي أن المتصفح سيتواصل مع الخادم عبر المنفذ الآمن Port 443 ويحمي البيانات من التنصت.'
        : 'يستخدم HTTP غير المشفر (شائع في التطوير المحلي مثل Flask على Port 5000 أو Port 80).',
    },
    domain: {
      title: 'اسم النطاق (Domain)',
      shortRole: `اسم الخادم الوجهة — نحتاج ترجمته عبر DNS (Port ${parsed.port})`,
      badge: parsed.domain,
      color: 'text-cyan-600 dark:text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
      desc: `هذا هو اسم الخادم الذي نبحث عنه. المتصفح لا يعرف أين يقع "${parsed.domain}" رقمياً بعد، لذلك سيسأل نظام DNS في الخطوة القادمة!`,
    },
    path: {
      title: 'المسار (Path)',
      shortRole: 'تحديد الصفحة أو الدالة المطلوبة داخل الخادم',
      badge: parsed.path,
      color: 'text-amber-600 dark:text-amber-400 border-amber-500/40 bg-amber-500/10',
      desc: 'يخبر تطبيق الـ Backend (مثل @app.route في Flask) أي صفحة أو ملف نريد فتحه داخل ذلك الموقع.',
    },
    query: {
      title: 'معاملات الاستعلام (Query)',
      shortRole: 'بيانات إضافية بصيغة Key=Value مرسلة مع الرابط',
      badge: parsed.query,
      color: 'text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/40 bg-fuchsia-500/10',
      desc: 'معاملات اختيارية تبدأ بعلامة (?) لتخصيص المحتوى المعروض مثل اسم الطالب أو رقم الأسبوع.',
    },
  };

  const activeInfo = partExplanations[selectedPart];

  return (
    <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 overflow-hidden shadow-lg">
      {/* Top Browser Bar + Presets */}
      <div className="px-4 py-2.5 bg-slate-200/80 dark:bg-slate-800/90 flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="mr-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            شريط عنوان المتصفح
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESET_URLS.map((preset) => (
            <button
              key={preset.url}
              type="button"
              onClick={() => selectPreset(preset)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                parsed.url === preset.url
                  ? 'bg-cyan-600 text-white border-cyan-500'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-cyan-400'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* URL Input */}
      <form onSubmit={handleApplyUrl} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border-2 border-cyan-500/60 focus-within:border-cyan-400">
          {parsed.isSecure ? (
            <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
          ) : (
            <Unlock className="w-4 h-4 text-amber-500 shrink-0" />
          )}
          <input
            type="text"
            dir="ltr"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-full bg-transparent outline-none font-mono text-sm sm:text-base text-slate-900 dark:text-slate-100"
            placeholder="https://cs50x.edu/hello"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
        >
          <span>تحليل</span>
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>

      {/* Big Color-Coded URL Tokens */}
      <div className="px-4 sm:px-6 pb-5">
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-center gap-2.5 p-5 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-lg sm:text-2xl font-extrabold"
        >
          <button
            type="button"
            onClick={() => setSelectedPart('protocol')}
            className={`px-3.5 py-2 rounded-xl border-2 transition-all cursor-pointer ${
              selectedPart === 'protocol'
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 scale-105'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:border-emerald-400'
            }`}
          >
            {parsed.protocol}://
          </button>

          <button
            type="button"
            onClick={() => setSelectedPart('domain')}
            className={`px-3.5 py-2 rounded-xl border-2 transition-all cursor-pointer ${
              selectedPart === 'domain'
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 scale-105'
                : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:border-cyan-400'
            }`}
          >
            {parsed.domain}
          </button>

          <button
            type="button"
            onClick={() => setSelectedPart('path')}
            className={`px-3.5 py-2 rounded-xl border-2 transition-all cursor-pointer ${
              selectedPart === 'path'
                ? 'bg-amber-500/25 border-amber-400 text-amber-200 scale-105'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:border-amber-400'
            }`}
          >
            {parsed.path}
          </button>

          {parsed.query !== 'لا يوجد' && (
            <button
              type="button"
              onClick={() => setSelectedPart('query')}
              className={`px-3.5 py-2 rounded-xl border-2 transition-all cursor-pointer ${
                selectedPart === 'query'
                  ? 'bg-fuchsia-500/25 border-fuchsia-400 text-fuchsia-200 scale-105'
                  : 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400 hover:border-fuchsia-400'
              }`}
            >
              {parsed.query}
            </button>
          )}
        </div>

        {/* Clean Selected Token Summary Bar + Expand Toggle */}
        <div className={`mt-4 p-4 rounded-xl border-2 transition-all ${activeInfo.color}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-0.5 rounded-lg bg-slate-950/85 text-white font-mono text-sm ltr-code">
                {activeInfo.badge}
              </span>
              <span className="font-extrabold text-sm sm:text-base">{activeInfo.title}:</span>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                {activeInfo.shortRole}
              </span>
            </div>

            {!isDetailed && (
              <button
                type="button"
                onClick={() => setLocalExpanded((e) => !e)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 cursor-pointer"
              >
                <span>{localExpanded ? 'إخفاء التفاصيل' : 'تفاصيل إضافية'}</span>
                {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {showDetails && (
            <div className="mt-3 pt-3 border-t border-current/20 space-y-3">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeInfo.desc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Protocol</span>
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white ltr-code">
                    {parsed.protocol.toUpperCase()}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-bold">
                    <Server className="w-3.5 h-3.5" />
                    <span>Host : Port</span>
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white ltr-code truncate">
                    {parsed.domain}:{parsed.port}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Path</span>
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white ltr-code truncate">
                    {parsed.path}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1 text-fuchsia-600 dark:text-fuchsia-400 font-bold">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Query</span>
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white ltr-code truncate">
                    {parsed.query}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
