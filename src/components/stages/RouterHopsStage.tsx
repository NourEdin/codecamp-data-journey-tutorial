import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Laptop,
  Play,
  RotateCcw,
  Router,
  Server,
  ShieldAlert,
} from 'lucide-react';

interface HopState {
  hopIndex: number;
  title: string;
  ttl: number;
  srcMac: string;
  dstMac: string;
  srcIp: string;
  dstIp: string;
  routingRule: string;
  explanation: string;
}

const HOPS: HopState[] = [
  {
    hopIndex: 0,
    title: 'القفزة 1: حاسوب الطالب ← راوتر المنزل',
    ttl: 64,
    srcMac: 'AA:BB:CC:11:22:33 (Laptop)',
    dstMac: 'DD:EE:FF:44:55:66 (Home Router)',
    srcIp: '82.129.40.12',
    dstIp: '104.16.85.20',
    routingRule: 'Default Gateway -> Home Router',
    explanation:
      'ينطلق الإطار الأول بقيمة TTL=64. لاحظ أن Dst MAC هو عنوان راوتر المنزل، بينما Dst IP هو عنوان خادم CS50x البعيد!',
  },
  {
    hopIndex: 1,
    title: 'القفزة 2: راوتر المنزل ← مقسم مزود الإنترنت (ISP)',
    ttl: 63,
    srcMac: '10:20:30:AA:BB:CC (Home WAN)',
    dstMac: '40:50:60:DD:EE:FF (ISP Router)',
    srcIp: '82.129.40.12',
    dstIp: '104.16.85.20',
    routingRule: '104.16.0.0/12 -> Next Hop via ISP Fiber',
    explanation:
      'فكّ راوتر المنزل غلاف الـ Frame القديم، أنقص TTL ليصبح 63، وصنع غلاف Frame جديداً بعناوين MAC جديدة تماماً للقفزة التالية!',
  },
  {
    hopIndex: 2,
    title: 'القفزة 3: مزود الإنترنت ← موجه الشبكة الدولية (Backbone)',
    ttl: 62,
    srcMac: '77:88:99:01:02:03 (ISP Border)',
    dstMac: 'AB:CD:EF:04:05:06 (Backbone IXP)',
    srcIp: '82.129.40.12',
    dstIp: '104.16.85.20',
    routingRule: 'BGP Route AS13335 -> Submarine Fiber Link',
    explanation:
      'تستمر الحزمة بالسفر عبر الألياف البصرية: نقص الـ TTL إلى 62، وتبدلت عناوين الـ MAC مجدداً، وبقي عنوانا الـ IP دون أي تغيير!',
  },
  {
    hopIndex: 3,
    title: 'القفزة 4: موجه مركز البيانات ← خادم CS50x النهائي!',
    ttl: 61,
    srcMac: 'DE:AD:BE:EF:10:01 (DC Switch)',
    dstMac: 'CA:FE:BA:BE:99:99 (CS50x NIC)',
    srcIp: '82.129.40.12',
    dstIp: '104.16.85.20',
    routingRule: 'Direct Connected -> Deliver to 104.16.85.20',
    explanation:
      'وصلت الحزمة بسلام وبقيمة TTL=61! يتعرف الخادم على عنوان الـ IP الخاص به فيفتح الحزمة ويسلم مقطع TCP للمنفذ 443.',
  },
];

export const RouterHopsStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [currentHop, setCurrentHop] = useState(0);
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;
  const hop = HOPS[currentHop];

  const nodes = [
    { label: 'الطالب', icon: Laptop },
    { label: 'Home Router', icon: Router },
    { label: 'ISP Router', icon: Router },
    { label: 'Backbone', icon: Router },
    { label: 'CS50x Server', icon: Server },
  ];

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 flex-wrap">
          {HOPS.map((h) => (
            <button
              key={h.hopIndex}
              type="button"
              onClick={() => setCurrentHop(h.hopIndex)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                currentHop === h.hopIndex
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-cyan-400'
              }`}
            >
              قفزة {h.hopIndex + 1} (TTL={h.ttl})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentHop(0)}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 cursor-pointer"
            title="إعادة من القفزة الأولى"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentHop((prev) => (prev < HOPS.length - 1 ? prev + 1 : 0))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{currentHop < HOPS.length - 1 ? 'القفزة التالية (Next Hop)' : 'إعادة الرحلة'}</span>
          </button>
        </div>
      </div>

      {/* Topology + Side-by-Side MAC vs IP Comparison */}
      <div className="p-5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-md">
        <div className="grid grid-cols-5 gap-2 items-center">
          {nodes.map((n, idx) => {
            const Icon = n.icon;
            const isSender = idx === currentHop;
            const isReceiver = idx === currentHop + 1;
            const isPassed = idx < currentHop;

            return (
              <div
                key={n.label}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  isSender || isReceiver
                    ? 'border-cyan-500 bg-cyan-500/15 scale-[1.03] shadow-sm'
                    : isPassed
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 opacity-55'
                }`}
              >
                <Icon
                  className={`w-6 h-6 mx-auto ${
                    isSender || isReceiver
                      ? 'text-cyan-600 dark:text-cyan-400'
                      : isPassed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400'
                  }`}
                />
                <p className="mt-1.5 text-[11px] sm:text-xs font-extrabold text-slate-900 dark:text-white ltr-code">
                  {n.label}
                </p>
                <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {isSender ? 'يُرسل 📤' : isReceiver ? 'يستلم 📥' : isPassed ? 'عبَر ✓' : 'انتظار'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Visual Comparison Boxes */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border-2 border-amber-500/60 bg-amber-500/10">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-amber-500/30">
              <span className="font-extrabold text-sm text-amber-800 dark:text-amber-300">
                Frame MAC (يتغير في كل قفزة 🔄)
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold ltr-code">
                Layer 2
              </span>
            </div>
            <div dir="ltr" className="mt-2.5 space-y-1.5 font-mono text-xs sm:text-sm">
              <div className="p-2 rounded-lg bg-slate-950 text-amber-300 flex justify-between gap-2">
                <span className="text-slate-400">Src MAC:</span>
                <span className="font-bold">{hop.srcMac}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 text-amber-300 flex justify-between gap-2">
                <span className="text-slate-400">Dst MAC:</span>
                <span className="font-bold">{hop.dstMac}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border-2 border-emerald-500/60 bg-emerald-500/10">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-500/30">
              <span className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                Packet IP (يبقى ثابتاً 📌)
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-extrabold ltr-code">
                TTL = {hop.ttl}
              </span>
            </div>
            <div dir="ltr" className="mt-2.5 space-y-1.5 font-mono text-xs sm:text-sm">
              <div className="p-2 rounded-lg bg-slate-950 text-emerald-300 flex justify-between gap-2">
                <span className="text-slate-400">Src IP:</span>
                <span className="font-bold">{hop.srcIp}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 text-emerald-300 flex justify-between gap-2">
                <span className="text-slate-400">Dst IP:</span>
                <span className="font-bold">{hop.dstIp}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Hop Status + Optional Routing Explanation */}
        <div className="mt-4 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
              {hop.title}
            </span>

            {!isDetailed && (
              <button
                type="button"
                onClick={() => setLocalExpanded((e) => !e)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>{localExpanded ? 'إخفاء الشرح' : 'تفاصيل التوجيه والـ TTL'}</span>
                {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {showDetails && (
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-xs font-mono text-cyan-700 dark:text-cyan-300 ltr-code">
                Routing Table: {hop.routingRule}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {hop.explanation}
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>إذا وصل الـ TTL إلى 0 يحذف الـ Router الحزمة لمنع الدوران اللانهائي.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
