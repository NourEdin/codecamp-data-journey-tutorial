import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Database, FileText, Server } from 'lucide-react';

type StatusPreset = '200' | '404' | '500';

export const BackendHttpStage: React.FC<{ isDetailed: boolean }> = ({ isDetailed }) => {
  const [activeNode, setActiveNode] = useState<'nginx' | 'flask' | 'sql' | 'response'>('flask');
  const [statusPreset, setStatusPreset] = useState<StatusPreset>('200');
  const [localExpanded, setLocalExpanded] = useState(false);

  const showDetails = isDetailed || localExpanded;

  const nodeDetails = {
    nginx: {
      title: '1. Web Server (Nginx)',
      desc: 'يستقبل اتصال TCP/TLS على المنفذ 443، ويقرأ سطر الطلب GET /hello ثم يمرره لتطبيق Python.',
      code: `GET /hello?student=ahmed HTTP/1.1
Host: cs50x.edu
Accept: text/html`,
    },
    flask: {
      title: '2. Backend (Python / Flask)',
      desc: 'يشغّل الدالة المربوطة بالمسار /hello، ويطلب بيانات الدرس من قاعدة البيانات لإنتاج الصفحة.',
      code: `@app.route("/hello")
def hello():
    student = request.args.get("student", "World")
    lesson = db.execute("SELECT title FROM weeks WHERE number = 8")
    return render_template("hello.html", name=student, lesson=lesson[0])`,
    },
    sql: {
      title: '3. SQL Database',
      desc: 'تنفذ قاعدة البيانات استعلام SQL بسرعة فائقة وتعيد النتيجة إلى كود الخادم بأمان.',
      code: `SELECT number, title FROM weeks WHERE number = 8;
-- Result: { number: 8, title: "HTML, CSS, JavaScript" }`,
    },
    response: {
      title: '4. HTTP Response',
      desc: 'يرسل الخادم رمز الحالة متبوعاً بكود الـ HTML النهائي ليعود في حزم TCP/IP إلى المتصفح.',
      code:
        statusPreset === '200'
          ? `HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<html>
  <body>
    <h1>مرحباً يا أحمد في CS50x!</h1>
    <button id="malan-btn">اضغط لتحية ديفيد مالان</button>
  </body>
</html>`
          : statusPreset === '404'
          ? `HTTP/1.1 404 Not Found
Content-Type: text/html; charset=UTF-8

<h1>404 — المسار غير موجود!</h1>`
          : `HTTP/1.1 500 Internal Server Error
Content-Type: text/plain; charset=UTF-8

500 — خطأ أثناء تنفيذ كود الخادم!`,
    },
  };

  const pipelineCards = [
    { key: 'nginx' as const, label: '1. Web Server', sub: 'HTTP Request', icon: Server },
    { key: 'flask' as const, label: '2. Flask App', sub: 'Python Logic', icon: Code2 },
    { key: 'sql' as const, label: '3. Database', sub: 'SQL Query', icon: Database },
    { key: 'response' as const, label: '4. Response', sub: `${statusPreset} Status`, icon: FileText },
  ];

  return (
    <div className="space-y-4">
      {/* 4-Step Server Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {pipelineCards.map((item) => {
          const Icon = item.icon;
          const active = activeNode === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveNode(item.key)}
              className={`p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer ${
                active
                  ? 'border-cyan-500 bg-cyan-500/15 shadow-md scale-[1.02]'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-cyan-400'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'text-cyan-500' : 'text-slate-400'}`} />
              <p className="mt-2 font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white ltr-code">
                {item.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 ltr-code">{item.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Code & HTTP Viewer */}
      <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white ltr-code">
              {nodeDetails[activeNode].title}
            </h4>
            {!isDetailed && (
              <button
                type="button"
                onClick={() => setLocalExpanded((e) => !e)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>{localExpanded ? 'إخفاء الشرح' : 'شرح الخطوة'}</span>
                {localExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 ml-1">رمز الحالة:</span>
            {(['200', '404', '500'] as StatusPreset[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setStatusPreset(code);
                  setActiveNode('response');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer transition-all ltr-code ${
                  statusPreset === code && activeNode === 'response'
                    ? code === '200'
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : code === '404'
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-rose-600 text-white border-rose-500'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {showDetails && (
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {nodeDetails[activeNode].desc}
          </p>
        )}

        <pre
          dir="ltr"
          className="mt-3 p-4 rounded-xl bg-slate-950 text-cyan-200 border border-slate-800 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed"
        >
          {nodeDetails[activeNode].code}
        </pre>
      </div>
    </div>
  );
};
