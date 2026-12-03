import React, { useState } from 'react';
import { Box, ChevronDown, ChevronUp, Cpu, FileCode2, Layers, Network, Radio } from 'lucide-react';

type LayerKey = 'http' | 'tcp' | 'ip' | 'ethernet';

interface HeaderField {
  name: string;
  value: string;
  meaning: string;
}

interface LayerSpec {
  key: LayerKey;
  unitName: string;
  arabicLayer: string;
  osiRef: string;
  badgeColor: string;
  borderStyle: string;
  icon: React.FC<{ className?: string }>;
  summary: string;
  fields: HeaderField[];
}

const LAYERS: LayerSpec[] = [
  {
    key: 'ethernet',
    unitName: 'Ethernet Frame',
    arabicLayer: 'طبقة ربط البيانات (الإطار المحلي)',
    osiRef: 'Layer 2',
    badgeColor: 'bg-amber-500 text-slate-950',
    borderStyle: 'border-amber-500/60 bg-amber-500/10',
    icon: Radio,
    summary:
      'الغلاف الخارجي في السلك أو الواي فاي: يحمل عنوان MAC الفيزيائي لجهازك وعنوان MAC للراوتر القادم مباشرةً.',
    fields: [
      {
        name: 'Src MAC',
        value: 'AA:BB:CC:11:22:33',
        meaning: 'العنوان الفيزيائي لكرت الشبكة في حاسوب الطالب.',
      },
      {
        name: 'Dst MAC',
        value: 'DD:EE:FF:44:55:66',
        meaning: 'العنوان الفيزيائي لراوتر المنزل (القفزة الأولى مباشرةً وليس خادم هارفارد!).',
      },
      {
        name: 'EtherType',
        value: '0x0800 (IPv4)',
        meaning: 'يخبر المستلم أن بداخل هذا الإطار حزمة من نوع IPv4.',
      },
      {
        name: 'FCS Trailer',
        value: '0x9A4F2C11',
        meaning: 'بصمة فحص الأخطاء في نهاية الإطار للتأكد من سلامة الإشارة.',
      },
    ],
  },
  {
    key: 'ip',
    unitName: 'IP Packet',
    arabicLayer: 'طبقة الشبكة (الحزمة العالمية)',
    osiRef: 'Layer 3',
    badgeColor: 'bg-emerald-500 text-slate-950',
    borderStyle: 'border-emerald-500/60 bg-emerald-500/10',
    icon: Network,
    summary:
      'غلاف التوجيه العالمي عبر الإنترنت: يحمل عنوان IP المرسل والوجهة النهائية (خادم CS50x)، وعداد القفزات TTL.',
    fields: [
      {
        name: 'Version',
        value: 'IPv4',
        meaning: 'الإصدار الرابع من بروتوكول الإنترنت (عناوين من 32 بت).',
      },
      {
        name: 'Src IP',
        value: '192.168.1.15 -> Public IP',
        meaning: 'عنوان IP الخاص بالمرسل حتى يتمكن الخادم من إعادة الرد إليه.',
      },
      {
        name: 'Dst IP',
        value: '104.16.85.20',
        meaning: 'عنوان IP النهائي لخادم cs50x.edu الذي حصلنا عليه من DNS.',
      },
      {
        name: 'TTL',
        value: '64',
        meaning: 'Time To Live: أقصى عدد موجّهات مسموح بعبورها قبل إتلاف الحزمة.',
      },
    ],
  },
  {
    key: 'tcp',
    unitName: 'TCP Segment',
    arabicLayer: 'طبقة النقل (المقطع المرقّم)',
    osiRef: 'Layer 4',
    badgeColor: 'bg-cyan-500 text-slate-950',
    borderStyle: 'border-cyan-500/60 bg-cyan-500/10',
    icon: Cpu,
    summary:
      'غلاف النقل الموثوق: يحدد منفذ المتصفح (54321) ومنفذ الخادم (443)، ويرقّم البيانات لضمان الترتيب.',
    fields: [
      {
        name: 'Src Port',
        value: '54321',
        meaning: 'منفذ مؤقت فتحه المتصفح على جهاز الطالب لهذه الجلسة.',
      },
      {
        name: 'Dst Port',
        value: '443 (HTTPS)',
        meaning: 'منفذ خادم الويب المشفر على خادم CS50x.',
      },
      {
        name: 'Seq / Ack',
        value: 'Seq=101, Ack=501',
        meaning: 'أرقام التسلسل والتأكيد لضمان ترتيب المقاطع وعدم ضياع أي جزء.',
      },
      {
        name: 'Flags',
        value: '[PSH, ACK]',
        meaning: 'راية تخبر الخادم بدفع البيانات فوراً لتطبيق الويب.',
      },
    ],
  },
  {
    key: 'http',
    unitName: 'HTTP Data',
    arabicLayer: 'طبقة التطبيقات (رسالة الويب)',
    osiRef: 'Layer 7',
    badgeColor: 'bg-fuchsia-500 text-white',
    borderStyle: 'border-fuchsia-500/60 bg-fuchsia-500/10',
    icon: FileCode2,
    summary: 'الرسالة الفعلية التي يقرأها خادم الويب ليعرف أي صفحة يرسل.',
    fields: [
      {
        name: 'Request Line',
        value: 'GET /hello HTTP/1.1',
        meaning: 'نريد قراءة (GET) المورد الموجود في المسار /hello.',
      },
      {
        name: 'Host',
        value: 'cs50x.edu',
        meaning: 'يحدد اسم الموقع المطلوب على الخادم.',
      },
      {
        name: 'Accept-Language',
        value: 'ar, en-US',
        meaning: 'اللغة المفضلة للمتصفح.',
      },
      {
        name: 'User-Agent',
        value: 'Chrome / 134',
        meaning: 'نوع المتصفح المرسل للطلب.',
      },
    ],
  },
];

export const EncapsulationStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [selectedLayer, setSelectedLayer] = useState<LayerKey>('ethernet');
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;
  const activeSpec = LAYERS.find((l) => l.key === selectedLayer) ?? LAYERS[0];

  return (
    <div className="space-y-4">
      {/* Nested Envelopes X-Ray Visual */}
      <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-950 p-4 sm:p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h4 className="font-extrabold text-sm sm:text-base">
              أغلفة الحزمة المتداخلة (اضغط على أي طبقة):
            </h4>
          </div>

          {/* Quick Layer Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const active = selectedLayer === layer.key;
              return (
                <button
                  key={layer.key}
                  type="button"
                  onClick={() => setSelectedLayer(layer.key)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ltr-code ${
                    active
                      ? 'bg-white text-slate-950 border-white'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{layer.key.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Nested Boxes */}
        <div
          onClick={() => setSelectedLayer('ethernet')}
          className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
            selectedLayer === 'ethernet'
              ? 'border-amber-400 bg-amber-500/15'
              : 'border-amber-500/40 bg-amber-500/5 hover:border-amber-400'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono ltr-code">
            <span className="font-extrabold text-amber-300">[Ethernet Header: MAC] — FRAME</span>
            <span className="text-amber-300/80">[FCS]</span>
          </div>

          <div
            onClick={(e) => {
              e.stopPropagation();
              setSelectedLayer('ip');
            }}
            className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
              selectedLayer === 'ip'
                ? 'border-emerald-400 bg-emerald-500/20'
                : 'border-emerald-500/40 bg-emerald-500/5 hover:border-emerald-400'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono ltr-code">
              <span className="font-extrabold text-emerald-300">
                [IP Header: Src/Dst IP, TTL=64] — PACKET
              </span>
              <span className="text-emerald-300/80">Layer 3</span>
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                setSelectedLayer('tcp');
              }}
              className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                selectedLayer === 'tcp'
                  ? 'border-cyan-400 bg-cyan-500/20'
                  : 'border-cyan-500/40 bg-cyan-500/5 hover:border-cyan-400'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono ltr-code">
                <span className="font-extrabold text-cyan-300">
                  [TCP Header: Port 54321 → 443] — SEGMENT
                </span>
                <span className="text-cyan-300/80">Layer 4</span>
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLayer('http');
                }}
                className={`p-3 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  selectedLayer === 'http'
                    ? 'border-fuchsia-400 bg-fuchsia-500/25'
                    : 'border-fuchsia-500/40 bg-fuchsia-500/10 hover:border-fuchsia-400'
                }`}
              >
                <span className="font-mono font-extrabold text-xs sm:text-sm text-fuchsia-200 ltr-code">
                  [HTTP: GET /hello HTTP/1.1 | Host: cs50x.edu]
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Header Fields Strip (expandable for definitions) */}
      <div className={`rounded-2xl border-2 p-4 transition-all ${activeSpec.borderStyle}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-slate-800 dark:text-white" />
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              {activeSpec.arabicLayer} — <span className="ltr-code">{activeSpec.unitName}</span>
            </h4>
            <span className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold ltr-code ${activeSpec.badgeColor}`}>
              {activeSpec.osiRef}
            </span>
          </div>

          {!isDetailed && (
            <button
              type="button"
              onClick={() => setLocalExpanded((e) => !e)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 cursor-pointer"
            >
              <span>{localExpanded ? 'إخفاء معاني الحقول' : 'شرح معاني الحقول'}</span>
              {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {activeSpec.fields.map((field) => (
            <div
              key={field.name}
              className="p-3 rounded-xl bg-white/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800"
            >
              <div className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 ltr-code">
                {field.name}
              </div>
              <code className="mt-1 inline-block text-xs font-bold text-cyan-700 dark:text-cyan-300 ltr-code">
                {field.value}
              </code>
              {showDetails && (
                <p className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                  {field.meaning}
                </p>
              )}
            </div>
          ))}
        </div>

        {showDetails && (
          <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
            {activeSpec.summary}
          </p>
        )}
      </div>
    </div>
  );
};
