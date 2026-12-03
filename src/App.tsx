import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  Presentation,
} from 'lucide-react';
import { JOURNEY_STAGES } from './data/journeyStages';
import { NavbarStepper } from './components/NavbarStepper';
import { StageQuizCard } from './components/StageQuizCard';
import { UrlParsingStage } from './components/stages/UrlParsingStage';
import { DnsStage } from './components/stages/DnsStage';
import { TcpHandshakeStage } from './components/stages/TcpHandshakeStage';
import { EncapsulationStage } from './components/stages/EncapsulationStage';
import { RouterHopsStage } from './components/stages/RouterHopsStage';
import { BackendHttpStage } from './components/stages/BackendHttpStage';
import { BrowserRenderStage } from './components/stages/BrowserRenderStage';
import { RecapQuizStage } from './components/stages/RecapQuizStage';

export function App() {
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  // Default to Short/Presentation mode (false) so slides are clean & uncluttered on Zoom!
  const [isDetailedMode, setIsDetailedMode] = useState(false);
  const [isHeaderDetailsOpen, setIsHeaderDetailsOpen] = useState(false);
  const [quizOpenTrigger, setQuizOpenTrigger] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [answeredByQuestionId, setAnsweredByQuestionId] = useState<Record<string, number>>({});

  const currentStage = JOURNEY_STAGES[currentStageIdx];
  const showFullIntro = isDetailedMode || isHeaderDetailsOpen;

  // Reset local stage expansion when moving to another stage
  useEffect(() => {
    setIsHeaderDetailsOpen(false);
  }, [currentStageIdx]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Listen to fullscreen changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation for Zoom Presenter (RTL: ArrowLeft -> Next stage, ArrowRight -> Previous stage)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        setCurrentStageIdx((idx) => Math.min(JOURNEY_STAGES.length - 1, idx + 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        setCurrentStageIdx((idx) => Math.max(0, idx - 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const { totalQuestions, totalCorrect } = useMemo(() => {
    let total = 0;
    let correct = 0;
    for (const st of JOURNEY_STAGES) {
      for (const q of st.questions) {
        total += 1;
        if (answeredByQuestionId[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
    }
    return { totalQuestions: total, totalCorrect: correct };
  }, [answeredByQuestionId]);

  const handleSelectStage = (index: number) => {
    setCurrentStageIdx(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restriction errors in embedded frames
    }
  };

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    setAnsweredByQuestionId((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetStageQuiz = (questionIds: string[]) => {
    setAnsweredByQuestionId((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        delete next[id];
      }
      return next;
    });
  };

  const handleResetAllQuizzes = () => {
    setAnsweredByQuestionId({});
  };

  const openAndScrollToStageQuiz = () => {
    setQuizOpenTrigger((c) => c + 1);
    setTimeout(() => {
      const el = document.getElementById('stage-quiz');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const renderStageSimulator = () => {
    switch (currentStage.id) {
      case 'url':
        return <UrlParsingStage isDetailed={isDetailedMode} />;
      case 'dns':
        return <DnsStage isDetailed={isDetailedMode} />;
      case 'tcp':
        return <TcpHandshakeStage isDetailed={isDetailedMode} />;
      case 'encapsulation':
        return <EncapsulationStage isDetailed={isDetailedMode} />;
      case 'routers':
        return <RouterHopsStage isDetailed={isDetailedMode} />;
      case 'backend':
        return <BackendHttpStage isDetailed={isDetailedMode} />;
      case 'frontend':
        return <BrowserRenderStage isDetailed={isDetailedMode} />;
      case 'recap':
        return (
          <RecapQuizStage
            stages={JOURNEY_STAGES}
            answeredByQuestionId={answeredByQuestionId}
            totalCorrect={totalCorrect}
            totalQuestions={totalQuestions}
            onJumpToStage={handleSelectStage}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <NavbarStepper
        stages={JOURNEY_STAGES}
        currentIndex={currentStageIdx}
        onSelectStage={handleSelectStage}
        isDetailedMode={isDetailedMode}
        onSetDetailedMode={setIsDetailedMode}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        showSpeakerNotes={showSpeakerNotes}
        onToggleSpeakerNotes={() => setShowSpeakerNotes((s) => !s)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        answeredByQuestionId={answeredByQuestionId}
        totalCorrect={totalCorrect}
        totalQuestions={totalQuestions}
        onResetAllQuizzes={handleResetAllQuizzes}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {/* Optional Instructor Speaker Notes Drawer */}
        {showSpeakerNotes && (
          <div className="mb-5 p-4 rounded-2xl border-2 border-violet-500/40 bg-violet-500/10 text-violet-950 dark:text-violet-100 shadow-sm">
            <div className="flex items-center gap-2 font-extrabold text-sm text-violet-700 dark:text-violet-300 mb-1.5">
              <Presentation className="w-4 h-4" />
              <span>ملاحظات المحاضر السريعة:</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm list-disc list-inside leading-relaxed">
              {currentStage.speakerNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Compact Presentation Header Card (expandable for detailed explanation) */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 px-5 py-4 shadow-sm mb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  المحطة {currentStage.stepNumber} / {JOURNEY_STAGES.length}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 ltr-code">
                  {currentStage.englishSubtitle}
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {currentStage.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 font-semibold">
                {currentStage.briefHint}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {!isDetailedMode && (
                <button
                  type="button"
                  onClick={() => setIsHeaderDetailsOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                  <span>{isHeaderDetailsOpen ? 'إخفاء الشرح' : 'توسيع التشبيه والشرح'}</span>
                  {isHeaderDetailsOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={openAndScrollToStageQuiz}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>أسئلة الفقرة ({currentStage.questions.length})</span>
              </button>
            </div>
          </div>

          {/* Expandable Story Analogy + Technical Bullet Points */}
          {showFullIntro && (
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-5 p-3.5 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-extrabold text-xs sm:text-sm">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>التشبيه القصصي: {currentStage.analogyTitle}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {currentStage.analogyText}
                </p>
              </div>

              <div className="lg:col-span-7 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-extrabold text-xs sm:text-sm mb-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>تفاصيل ما يحدث تقنياً:</span>
                </div>
                <ul className="space-y-1">
                  {currentStage.summaryPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Stage Simulator */}
        <section aria-label="المحاكاة التفاعلية">{renderStageSimulator()}</section>

        {/* Per-Stage Interactive Multiple Choice Quiz */}
        <StageQuizCard
          stageStepNumber={currentStage.stepNumber}
          stageShortTitle={currentStage.shortTitle}
          questions={currentStage.questions}
          isDetailedMode={isDetailedMode}
          forceOpenCounter={quizOpenTrigger}
          answeredByQuestionId={answeredByQuestionId}
          onSelectAnswer={handleSelectAnswer}
          onResetStageQuiz={handleResetStageQuiz}
        />

        {/* Bottom Stage Navigation */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            disabled={currentStageIdx === 0}
            onClick={() => handleSelectStage(currentStageIdx - 1)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>
              {currentStageIdx > 0
                ? `السابق: ${JOURNEY_STAGES[currentStageIdx - 1].shortTitle}`
                : 'بداية الرحلة'}
            </span>
          </button>

          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            التنقل السريع: الأسهم (← / →)
          </span>

          <button
            type="button"
            disabled={currentStageIdx === JOURNEY_STAGES.length - 1}
            onClick={() => handleSelectStage(currentStageIdx + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-l from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-md shadow-cyan-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <span>
              {currentStageIdx < JOURNEY_STAGES.length - 1
                ? `التالي: ${JOURNEY_STAGES[currentStageIdx + 1].shortTitle}`
                : 'نهاية الرحلة 🎉'}
            </span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
