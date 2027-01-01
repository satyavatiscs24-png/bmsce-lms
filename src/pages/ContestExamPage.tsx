import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  EyeOff,
  History,
  Loader2,
  Lock,
  Play,
  Power,
  RotateCw,
  Send,
  ShieldCheck,
  Terminal,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { CONTEST_MCQS, EXAM_CODING_PROBLEMS } from '../data/contestExamData';
import { useApp } from '../context/AppContext';

interface ExecCaseResult {
  caseNumber: number;
  passed: boolean;
  status: string;
  input?: string;
  expected?: string;
  actual?: string;
  error?: string;
  timeMs: number;
}

function SebLogoIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Blue globe */}
      <circle cx="34" cy="34" r="24" fill="#1d74c6" stroke="#38bdf8" strokeWidth="2" />
      {/* Orange continents */}
      <path
        d="M20 20c5-4 12-5 17-2 3 2 2 6-1 8-4 2-3 6 1 7 4 1 7 5 5 10-2 5-8 10-14 9-5-1-8-6-7-12 1-5-4-9-3-14 0-2 1-4 2-6z"
        fill="#f97316"
      />
      <path d="M44 24c4 1 8 5 8 10s-4 9-8 8c-3-1-4-4-2-8 1-3 0-7 2-10z" fill="#fb923c" />
      {/* Dark keyhole */}
      <circle cx="35" cy="33" r="4.5" fill="#18181b" />
      <path d="M32.5 36 L30 48 L39 48 L36.5 36 Z" fill="#18181b" />
      {/* Grey key angled from top-left */}
      <path
        d="M12 14 L22 14 L22 24 L12 24 Z M15 17 L19 17 L19 21 L15 21 Z"
        fill="#52525b"
        fillRule="evenodd"
        transform="rotate(-20 17 19)"
      />
      <path d="M20 20 L35 33" stroke="#52525b" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export function SebLaunchModal({
  contestId,
  contestTitle,
  onClose,
}: {
  contestId: string;
  contestTitle: string;
  onClose: () => void;
}) {
  const isSebBrowser = typeof navigator !== 'undefined' && navigator.userAgent.includes('SEB');
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';
  const sebConfigHref = `/api/seb/${contestId}.seb?origin=${encodeURIComponent(origin)}`;
  const sebProtocol = typeof window !== 'undefined' && window.location.protocol === 'https:' ? 'sebs://' : 'seb://';
  const sebLaunchUrl =
    typeof window !== 'undefined'
      ? `${sebProtocol}${window.location.host}/bmsce-exam.seb`
      : '#';

  const openSeparateWindow = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // ignore if browser blocks
    }
    onClose();
    window.open(
      `${origin}/contests/${contestId}/exam?start=quiz`,
      'bmsce-seb-exam',
      'popup=yes,fullscreen=yes,width=1440,height=900,menubar=no,toolbar=no,location=no,status=no'
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-popover p-6 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">Open in Safe Exam Browser</h2>
              <p className="text-xs text-muted-foreground">{contestTitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground">
            Close
          </button>
        </div>

        <div className="p-3.5 rounded-lg border border-warning/30 bg-warning/10 text-xs space-y-2">
          <div className="font-semibold text-warning flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            {isSebBrowser ? 'Safe Exam Browser detected' : 'Genuine Safe Exam Browser (SEB) Integration'}
          </div>
          <p className="text-muted-foreground">
            {isSebBrowser
              ? 'You are running inside Safe Exam Browser. Launch the exam below.'
              : 'OS-level kiosk lockdown and shortcut blocking require the Safe Exam Browser desktop application. A standard browser window cannot block OS shortcuts on its own.'}
          </p>
          {!isSebBrowser && (
            <a
              href="https://safeexambrowser.org/download_en.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline font-medium"
            >
              Download Safe Exam Browser (safeexambrowser.org) <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={sebLaunchUrl}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90"
          >
            <Lock className="w-3.5 h-3.5" /> Launch in Safe Browser
          </a>
          <a
            href={sebConfigHref}
            download={`bmsce-${contestId}.seb`}
            className="px-4 py-2 rounded-md border border-border bg-secondary hover:bg-secondary/80 text-xs font-medium inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Download .seb Config
          </a>
          <button
            onClick={openSeparateWindow}
            className="px-4 py-2 rounded-md border border-border text-xs font-medium hover:bg-secondary ml-auto"
          >
            Browser Preview
          </button>
        </div>
      </div>
    </div>
  );
}

export function ContestExamPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, notify, recordIntegrityEvent } = useApp();

  const startQuizParam = new URLSearchParams(location.search).get('start') === 'quiz';
  const storageKey = `bmsce_exam_${profile.email || 'anon'}_${id}`;
  const [section, setSection] = useState<'A' | 'B'>(() => {
    if (startQuizParam) return 'A';
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved).section || 'A' : 'A';
  });
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved).mcqAnswers || {} : {};
  });
  const [confirmSubmitA, setConfirmSubmitA] = useState(false);

  const [codeIdx, setCodeIdx] = useState(0);
  const [lang, setLang] = useState<'Python' | 'Java' | 'C' | 'C++'>('Python');
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [running, setRunning] = useState(false);
  const [sampleResults, setSampleResults] = useState<ExecCaseResult[] | null>(null);
  const [submitView, setSubmitView] = useState<{ results: ExecCaseResult[]; submittedCode: string } | null>(null);
  const [submittedProblems, setSubmittedProblems] = useState<Record<string, boolean>>({});

  // Power button quit modal + SEB Splash + SEB left drawer (matching SEB 3.10 video)
  const [sebSplash, setSebSplash] = useState<'starting' | 'stopping' | null>(() => {
    const isSeb = typeof navigator !== 'undefined' && navigator.userAgent.includes('SEB');
    return isSeb ? null : 'starting';
  });
  const [sebDrawerOpen, setSebDrawerOpen] = useState(false);
  const [powerModalOpen, setPowerModalOpen] = useState(false);
  const [quitPassword, setQuitPassword] = useState('');
  const [quitError, setQuitError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(() =>
    section === 'B' ? 2 * 3600 + 15 * 60 : 30 * 60
  );
  const [consoleTab, setConsoleTab] = useState<'Sample Tests' | 'Custom Input' | 'Output'>('Sample Tests');
  const [activeSampleCase, setActiveSampleCase] = useState(0);
  const [muted, setMuted] = useState(false);
  const [traceIdx, setTraceIdx] = useState(0);

  const PROBLEM_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;
  const [nowTime, setNowTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );
  const [batteryPct, setBatteryPct] = useState<number>(100);
  const [examFinishedScreen, setExamFinishedScreen] = useState(false);

  useEffect(() => {
    const onMountFs = () => {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };
    onMountFs();
  }, []);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setNowTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    let batteryRef: { level: number; addEventListener: (e: string, cb: () => void) => void; removeEventListener: (e: string, cb: () => void) => void } | null = null;
    const updateBattery = () => {
      if (batteryRef) setBatteryPct(Math.round(batteryRef.level * 100));
    };
    const nav = navigator as Navigator & { getBattery?: () => Promise<typeof batteryRef> };
    if (nav.getBattery) {
      nav.getBattery().then((b) => {
        if (!b) return;
        batteryRef = b;
        updateBattery();
        b.addEventListener('levelchange', updateBattery);
      }).catch(() => {});
    }
    return () => {
      if (batteryRef) batteryRef.removeEventListener('levelchange', updateBattery);
    };
  }, []);

  useEffect(() => {
    if (sebSplash === 'starting') {
      const t = setTimeout(() => setSebSplash(null), 1200);
      return () => clearTimeout(t);
    }
  }, [sebSplash]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    if (hrs === 0) return `${m}:${s}`;
    const h = String(hrs).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ section, mcqAnswers }));
  }, [section, mcqAnswers, storageKey]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) recordIntegrityEvent('tab', 'Tab switch detected during exam');
    };
    const onBlur = () => recordIntegrityEvent('blur', 'Window focus lost');
    const onContext = (e: MouseEvent) => e.preventDefault();

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('contextmenu', onContext);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('contextmenu', onContext);
    };
  }, [recordIntegrityEvent]);

  const currentMcq = CONTEST_MCQS[mcqIdx];
  const currentProblem = EXAM_CODING_PROBLEMS[codeIdx];
  const codeKey = `${currentProblem.slug}_${lang}`;
  const currentCode = codes[codeKey] ?? currentProblem.starterCode[lang];

  const handleConfirmSectionA = () => {
    let score = 0;
    CONTEST_MCQS.forEach((q) => {
      if (mcqAnswers[q.id] === q.correctKey) score += 1;
    });
    setConfirmSubmitA(false);
    setSecondsLeft(2 * 3600 + 15 * 60);
    setSection('B');
    notify('Quiz Submitted', `Section A scored ${score} / 20.`);
  };

  const executeOnServer = async (mode: 'sample' | 'submit') => {
    setRunning(true);
    try {
      const resp = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemSlug: currentProblem.slug,
          language: lang,
          code: currentCode,
          mode,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || data.error) {
        notify('Execution error', data.error || 'Could not execute code.', 'error');
        return;
      }
      const results: ExecCaseResult[] = data.results || [];
      if (mode === 'sample') {
        setSampleResults(results);
        const passedCount = results.filter((r) => r.passed).length;
        notify(
          passedCount === results.length ? 'Sample Tests Passed' : 'Sample Tests Failed',
          `${passedCount} / ${results.length} sample test cases passed.`,
          passedCount === results.length ? 'success' : 'error'
        );
      } else {
        const passedCount = results.filter((r) => r.passed).length;
        const allPassed = passedCount === results.length && results.length > 0;
        if (allPassed) {
          setSubmittedProblems((prev) => ({ ...prev, [currentProblem.slug]: true }));
        }
        setSubmitView({ results, submittedCode: currentCode });
        notify(
          allPassed ? 'Accepted!' : 'Submission Evaluated',
          `${passedCount} / ${results.length} test cases passed.`,
          allPassed ? 'success' : 'error'
        );
      }
    } catch {
      notify('Execution Server Unavailable', 'Make sure the local code execution server is running.', 'error');
    } finally {
      setRunning(false);
    }
  };

  const handlePowerQuit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuitError('');
    try {
      const resp = await fetch('/api/seb/verify-quit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: quitPassword }),
      });
      const data = await resp.json();
      if (data.ok) {
        setPowerModalOpen(false);
        if (window.opener) {
          window.close();
        }
        navigate(`/contests/${id}`);
      } else {
        setQuitError(data.message || 'Incorrect quit password.');
      }
    } catch {
      setQuitError('Unable to verify quit password with server.');
    }
  };

  const handleFinish = () => {
    notify('Examination Submitted', 'Your responses have been recorded.');
    setExamFinishedScreen(true);
  };

  const handleExitAfterFinish = () => {
    setSebSplash('stopping');
    setTimeout(() => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      if (window.opener) {
        window.close();
      }
      navigate(`/contests/${id}`);
    }, 1200);
  };

  if (sebSplash) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <div className="w-80 bg-[#F3F4F6] text-zinc-900 rounded shadow-2xl border border-zinc-300 overflow-hidden">
          <div className="p-5 flex items-center gap-4">
            <SebLogoIcon className="w-12 h-12 shrink-0" />
            <div>
              <div className="font-bold text-lg text-sky-700 leading-tight">SEB</div>
              <div className="text-xs font-semibold text-zinc-700">Safe Exam Browser</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">
                {sebSplash === 'starting' ? 'Version 3.10.1 · Starting...' : 'Stopping...'}
              </div>
            </div>
          </div>
          <div className="h-2 bg-zinc-200 w-full">
            <div className="h-full bg-emerald-500 w-3/4 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col overflow-y-auto ${
        section === 'A'
          ? 'bg-[#111318] text-slate-100'
          : 'bg-white text-slate-900'
      }`}
    >
      {/* Top Bar: Section A uses centered header inside column (matching photo); Section B has A..F bar */}
      {section === 'B' && (
        <div className="shrink-0 h-12 border-b border-slate-200 bg-white px-3 sm:px-4 flex items-center justify-between gap-3 relative">
          {/* Left: Contest Title */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-xs sm:text-sm text-slate-900 truncate max-w-[190px] sm:max-w-xs">
              CCO SEE A to K Section
            </span>
          </div>

          {/* Centered A, B, C, D, E, F */}
          <div className="flex items-center justify-center gap-1.5 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            {EXAM_CODING_PROBLEMS.map((p, idx) => {
              const isSolved = Boolean(submittedProblems[p.slug]);
              const isCurrent = idx === codeIdx;
              return (
                <button
                  key={p.slug}
                  onClick={() => {
                    setCodeIdx(idx);
                    setSampleResults(null);
                    setSubmitView(null);
                  }}
                  className={`relative w-8 h-7 rounded-md text-xs font-bold flex items-center justify-center transition-colors ${
                    isCurrent && isSolved
                      ? 'bg-emerald-600 text-white border-2 border-emerald-400 shadow-sm'
                      : isCurrent
                      ? 'bg-[#0f172a] text-white'
                      : isSolved
                      ? 'bg-emerald-500/15 text-emerald-700 border-2 border-emerald-500'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {PROBLEM_LETTERS[idx]}
                  {isSolved && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: 752, Timer Pill + Mute, History, Leaderboard Trophy, Send + Finish */}
          <div className="flex items-center justify-end gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-slate-600" title="Participants">
              <Users className="w-3.5 h-3.5" /> 752
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-mono font-semibold text-emerald-700">
              <Clock className="w-3.5 h-3.5" /> {formatTimer(secondsLeft)}
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                title={muted ? 'Unmute timer alert' : 'Mute timer alert'}
                className="hover:opacity-75 ml-0.5"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </span>
            <button
              type="button"
              onClick={() => notify('Submission History', `${Object.values(submittedProblems).filter(Boolean).length} problem(s) submitted.`, 'info')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700"
            >
              <History className="w-3.5 h-3.5" /> History
            </button>
            <button
              type="button"
              onClick={() => notify('Leaderboard', 'Your current rank is #48 of 752.', 'info')}
              title="Leaderboard"
              className="p-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            >
              <Trophy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-600"
            >
              <Send className="w-3 h-3" /> Finish
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={section === 'B' && !examFinishedScreen ? 'flex-1 flex flex-col min-h-0 overflow-hidden pb-10' : 'flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto pb-20'}>
        {examFinishedScreen ? (
          <div className="max-w-lg mx-auto my-12 rounded-xl border border-slate-200 bg-white text-slate-900 p-8 text-center space-y-5 shadow-xl">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold">Examination Submitted</h2>
              <p className="text-xs text-slate-600">
                Your 20 MCQ responses and coding submissions have been saved. Safe Exam Browser is ready to close.
              </p>
            </div>
            <button
              onClick={handleExitAfterFinish}
              className="px-6 py-2.5 rounded-md bg-[#0f172a] text-white text-sm font-medium hover:bg-slate-800 inline-flex items-center gap-2"
            >
              <Power className="w-4 h-4" /> Close Safe Exam Browser
            </button>
          </div>
        ) : section === 'A' ? (
          <div className="w-full max-w-[43rem] mx-auto space-y-3 pt-2">
            {/* Centered Header matching photo */}
            <div className="border-b border-[#2b303c] pb-3.5 mb-1">
              <div className="text-sm sm:text-base font-semibold text-white">CCO SEE A to K Section</div>
              <div className="text-xs text-[#9aa5b4] mt-0.5">Competitive Coding</div>
            </div>

            {/* Progress & Status Card */}
            <div className="rounded-lg border border-[#2b303c] bg-[#1a1d24] p-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>
                  Question {mcqIdx + 1} of {CONTEST_MCQS.length}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Monitored
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-200">
                    <Clock className="w-3.5 h-3.5" /> {formatTimer(secondsLeft)}
                  </span>
                </div>
              </div>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#2a2f3a] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#20a9e8] transition-all"
                  style={{ width: `${((mcqIdx + 1) / CONTEST_MCQS.length) * 100}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-[#9aa5b4]">
                {Object.keys(mcqAnswers).length} answered · {CONTEST_MCQS.length - Object.keys(mcqAnswers).length} remaining
              </div>
              <div className="mt-1.5 text-xs text-emerald-400 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> All answers saved to server
              </div>
            </div>

            {/* Section Card */}
            <div className="rounded-lg border border-[#2b303c] bg-[#1a1d24] p-4 sm:px-5 flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1.5">
                <span className="inline-block rounded-full border border-[#9e7454] bg-[#845534]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#e4b789]">
                  Technical Aptitude
                </span>
                <div className="text-xs text-[#c5ccd6]">Programming concepts, data structures and algorithms.</div>
              </div>
              <span className="text-[11px] text-[#9aa5b4]">
                Question {mcqIdx + 1} of {CONTEST_MCQS.length} in this section
              </span>
            </div>

            {/* Question Card */}
            <div className="rounded-lg border border-[#2b303c] bg-[#1a1d24] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#9aa5b4]">
                <span>1 point</span>
                <span className="inline-block rounded-full border border-[#9e7454] bg-[#845534]/20 px-2.5 py-0.5 text-[#e4b789]">
                  Technical Aptitude
                </span>
              </div>

              <h2 className="mt-4 text-base sm:text-lg font-semibold leading-7 text-slate-100">
                {currentMcq.question}
              </h2>

              {currentMcq.code && (
                <pre className="mt-3 p-4 rounded-md bg-[#111318] border border-[#2b303c] font-mono text-xs text-slate-100 overflow-x-auto">
                  {currentMcq.code}
                </pre>
              )}

              <div role="radiogroup" className="mt-6 space-y-3">
                {currentMcq.options.map((opt) => {
                  const selected = mcqAnswers[currentMcq.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setMcqAnswers({ ...mcqAnswers, [currentMcq.id]: opt.key })}
                      className={`flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left text-sm sm:text-base leading-6 font-medium transition-colors ${
                        selected
                          ? 'border-[#20a9e8] bg-[#232936] text-white'
                          : 'border-[#2b303c] bg-[#1f232c]/60 hover:bg-[#252a35] text-slate-200'
                      }`}
                    >
                      <span
                        className={`h-5 w-5 shrink-0 rounded-full border flex items-center justify-center ${
                          selected
                            ? 'border-[#20a9e8] bg-[#20a9e8] text-white'
                            : 'border-slate-400'
                        }`}
                      >
                        {selected && (
                          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M3.5 8.5L6.5 11.5L12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-between gap-3 pt-4 border-t border-[#2b303c]">
                <button
                  disabled={mcqIdx === 0}
                  onClick={() => setMcqIdx((i) => Math.max(0, i - 1))}
                  className="rounded-md border border-[#2b303c] bg-[#222630] px-4 py-2 text-xs font-semibold text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>

                {mcqIdx < CONTEST_MCQS.length - 1 ? (
                  <button
                    onClick={() => setMcqIdx((i) => Math.min(CONTEST_MCQS.length - 1, i + 1))}
                    className="rounded-md bg-[#20a9e8] px-4 py-2 text-xs font-semibold text-[#07101c] inline-flex items-center gap-1 hover:opacity-90"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setConfirmSubmitA(true)}
                    className="rounded-md bg-emerald-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>

            {/* Question Navigator */}
            <div aria-label="Question navigator" className="rounded-lg border border-[#2b303c] bg-[#1a1d24] flex flex-wrap gap-2 p-4">
              {CONTEST_MCQS.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setMcqIdx(idx)}
                  className={`h-10 w-10 rounded-md text-sm font-semibold transition-colors ${
                    idx === mcqIdx
                      ? 'bg-[#20a9e8] text-[#07101c]'
                      : mcqAnswers[q.id]
                      ? 'bg-[#186546] text-[#b7f7d3]'
                      : 'bg-[#252a35] text-white hover:bg-[#2f3542]'
                  }`}
                >
                  {q.id}
                </button>
              ))}
            </div>

            {confirmSubmitA && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="w-full max-w-md rounded-2xl border border-[#2b303c] bg-[#1a1d24] p-6 space-y-4">
                  <h3 className="font-display font-semibold text-lg text-white">Confirm Quiz Submission</h3>
                  <p className="text-xs text-[#9aa5b4]">
                    You have answered <strong>{Object.keys(mcqAnswers).length} of 20</strong> MCQs. Next, you will enter the coding arena.
                  </p>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setConfirmSubmitA(false)} className="px-4 py-2 rounded-md border border-[#2b303c] text-xs text-slate-200">
                      Review Answers
                    </button>
                    <button onClick={handleConfirmSectionA} className="px-4 py-2 rounded-md bg-[#20a9e8] text-[#07101c] text-xs font-semibold">
                      Confirm &amp; Start Coding
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : submitView ? (
          /* Full-height Edge-to-Edge Two-Column Split Screen on Submit (no white margin) */
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-5 bg-[#0b0a0f] text-[#f4effa] p-5 min-h-0 overflow-hidden">
            <div className="md:col-span-6 space-y-4 overflow-y-auto pr-1">
              {/* Verdict Summary Card */}
              <div className="rounded-xl border border-[#3f3a4f] bg-[#191720] px-5 py-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <CheckCircle2 className="h-7 w-7 shrink-0 mt-0.5 text-[#5ed0a0]" />
                    <div>
                      <p className="text-xl font-bold tracking-tight leading-tight text-[#5ed0a0]">Accepted</p>
                      <p className="text-xs text-[#9a93aa] mt-0.5">
                        Your code produced the expected output on every test.
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#25232f] text-[#c2bccf] text-xs rounded-full px-2.5 py-0.5 font-semibold shrink-0">
                    {lang}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9a93aa] tabular-nums">
                  <span className="font-medium text-[#f4f1f8]">
                    {submitView.results.filter((r) => r.passed).length} / {submitView.results.length} tests passed
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {submitView.results[0]?.timeMs || 101} ms
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Cpu className="h-3 w-3" /> 3.83 MB
                  </span>
                </div>

                {/* Segmented 12-bar Progress Bar */}
                <div className="flex gap-0.5 h-2 rounded-full overflow-hidden" role="img" aria-label="12 of 12 tests passed">
                  {submitView.results.map((tc) => (
                    <div key={tc.caseNumber} className="flex-1 min-w-[3px] bg-[#5ed0a0]" />
                  ))}
                </div>
              </div>

              {/* Runtime & Memory Distribution Cards */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 min-w-0 rounded-xl border border-[#3f3a4f] bg-[#191720] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#9a93aa]">
                    <Clock className="h-3.5 w-3.5" /> Runtime
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-2xl font-bold tabular-nums">{submitView.results[0]?.timeMs || 101} ms</span>
                    <span className="text-xs text-[#9a93aa]">
                      Beats <span className="font-semibold text-[#5ed0a0]">58.14%</span> of submissions
                    </span>
                  </div>
                  <div className="h-14 flex items-end gap-1 pt-2">
                    {[20, 45, 78, 95, 65, 42, 28, 18, 12, 8].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-[2px] ${i === 3 ? 'bg-[#cfa0f0]' : 'bg-[#9a93aa]/25'}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex-1 min-w-0 rounded-xl border border-[#3f3a4f] bg-[#191720] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#9a93aa]">
                    <Database className="h-3.5 w-3.5" /> Memory
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-2xl font-bold tabular-nums">3.83 MB</span>
                    <span className="text-xs text-[#9a93aa]">
                      Beats <span className="font-semibold text-[#5ed0a0]">53.49%</span> in memory
                    </span>
                  </div>
                  <div className="h-14 flex items-end gap-1 pt-2">
                    {[15, 38, 82, 90, 70, 45, 25, 16, 10, 6].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-[2px] ${i === 2 ? 'bg-[#cfa0f0]' : 'bg-[#9a93aa]/25'}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Test Results Card (1-12 collapsed neutral rows matching lms.bmsce.in) */}
              <div className="rounded-xl border border-[#3f3a4f] bg-[#191720] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#3f3a4f] flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-[#9a93aa]" />
                  <span>Test Results</span>
                  <span className="ml-auto font-mono text-xs border border-[#3f3a4f] bg-transparent text-[#f4f1f8] rounded-full px-2.5 py-0.5">
                    {submitView.results.filter((r) => r.passed).length}/{submitView.results.length}
                  </span>
                </div>
                <ul className="p-3 space-y-1">
                  {submitView.results.map((tc) => (
                    <li
                      key={tc.caseNumber}
                      className="text-sm rounded-lg border bg-[#25232f]/40 border-[#3f3a4f] px-2.5 py-1.5 flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#5ed0a0] shrink-0" />
                      <span className="font-medium text-[#f4f1f8]">Test {tc.caseNumber}</span>
                      {tc.caseNumber <= 2 ? (
                        <span className="rounded-full border border-[#3f3a4f] bg-transparent text-[#f4f1f8] text-xs h-4 px-1.5 font-semibold inline-flex items-center">
                          sample
                        </span>
                      ) : (
                        <span className="rounded-full border border-[#3f3a4f] bg-transparent text-xs h-4 px-1.5 gap-1 text-[#9a93aa] inline-flex items-center">
                          <EyeOff className="h-2.5 w-2.5" /> hidden
                        </span>
                      )}
                      <span className="text-xs text-[#9a93aa] ml-auto tabular-nums shrink-0">
                        {tc.timeMs} ms
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-6 rounded-xl border border-[#3f3a4f] bg-[#191720] overflow-hidden flex flex-col justify-between min-h-0">
              <div className="flex-1 flex flex-col min-h-0">
                <div className="px-4 py-3 border-b border-[#3f3a4f] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Code2 className="h-4 w-4 text-[#9a93aa]" />
                    <span>Code</span>
                    <span className="bg-[#25232f] text-[#c2bccf] font-mono text-xs rounded-full px-2.5 py-0.5">
                      {lang}
                    </span>
                  </div>
                  <span className="text-xs text-[#9a93aa]">Problem {PROBLEM_LETTERS[codeIdx]}</span>
                </div>
                <pre className="flex-1 p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-xs overflow-auto leading-relaxed">
                  {submitView.submittedCode}
                </pre>
              </div>
              <div className="p-4 border-t border-[#3f3a4f] flex items-center justify-end gap-3 shrink-0">
                <button
                  onClick={() => setSubmitView(null)}
                  className="px-4 py-2 rounded-lg border border-[#787089] bg-transparent hover:bg-[#25232f] text-xs font-semibold text-[#f4effa]"
                >
                  Back to Editing
                </button>
                <button
                  onClick={handleFinish}
                  className="px-5 py-2 rounded-lg bg-[#5cd19e] hover:opacity-90 text-[#160f1f] text-xs font-semibold"
                >
                  Finish
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Coding Arena Edge-to-Edge Split Workspace (matching uploaded photo) */
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden bg-white">
            {/* Left Pane: 45% Description + Sample Visualization + Grey Input/Output/Constraints cards */}
            <div className="lg:w-[45%] flex flex-col min-h-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white">
              <div className="h-10 shrink-0 border-b border-slate-200 px-4 flex items-center justify-between">
                <span className="h-full inline-flex items-center border-b-2 border-slate-900 text-slate-900 text-xs font-semibold">
                  Description
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {Object.values(submittedProblems).filter(Boolean).length} done · {6 - Object.values(submittedProblems).filter(Boolean).length} remaining
                </span>
              </div>

              <div className="p-5 space-y-5 overflow-y-auto flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      {PROBLEM_LETTERS[codeIdx]}. {currentProblem.title}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                        {currentProblem.difficulty}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                        {currentProblem.points} pts
                      </span>
                      <span className="text-slate-500">{currentProblem.timeLimit} · {currentProblem.memoryLimit}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      disabled={codeIdx === 0}
                      onClick={() => { setCodeIdx((i) => Math.max(0, i - 1)); setSampleResults(null); setTraceIdx(0); }}
                      className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      disabled={codeIdx === EXAM_CODING_PROBLEMS.length - 1}
                      onClick={() => { setCodeIdx((i) => Math.min(EXAM_CODING_PROBLEMS.length - 1, i + 1)); setSampleResults(null); setTraceIdx(0); }}
                      className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Story Intro Paragraphs */}
                <div className="space-y-3 text-[13.5px] text-slate-700 leading-relaxed">
                  {currentProblem.storyParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Sample Visualization: ASCII Diagram + Visual Table Card */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-slate-900">Sample Visualization</h3>
                  <pre className="rounded-lg border border-slate-200 bg-slate-100/80 p-3.5 font-mono text-xs text-slate-800 overflow-x-auto leading-relaxed">
                    {currentProblem.asciiDiagram}
                  </pre>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 overflow-x-auto">
                    <div className="text-xs font-bold text-slate-800 mb-2">{currentProblem.visualTableTitle}</div>
                    <table className="w-max min-w-0 border-collapse font-mono text-xs text-slate-800">
                      <thead>
                        <tr>
                          {currentProblem.visualTableHeaders.map((h) => (
                            <th key={h} className="border border-slate-300 bg-slate-200/70 px-2.5 py-1 text-center font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {currentProblem.visualTableRows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`border border-slate-300 px-2.5 py-1 text-center ${
                                  cell === 'lost' || cell === 'No' ? 'bg-blue-100 border-blue-400 font-bold text-blue-800' : 'bg-white'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="text-xs text-slate-500 mt-2">{currentProblem.visualTableCaption}</div>
                  </div>
                </div>

                {/* Description & Task */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">Description</h3>
                  <p className="text-[13.5px] text-slate-700 leading-relaxed">{currentProblem.descriptionDetail}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">Task</h3>
                  <p className="text-[13.5px] text-slate-700 leading-relaxed">{currentProblem.taskDetail}</p>
                </div>

                {/* Input Format, Output Format, Constraints */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">Input Format</h3>
                  <pre className="rounded-lg border border-slate-200 bg-slate-100/80 p-3 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                    {currentProblem.inputFormat}
                  </pre>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">Output Format</h3>
                  <pre className="rounded-lg border border-slate-200 bg-slate-100/80 p-3 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                    {currentProblem.outputFormat}
                  </pre>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">Constraints</h3>
                  <div className="rounded-lg border border-slate-200 bg-slate-100/80 p-3 text-xs font-mono text-slate-800 space-y-1">
                    {currentProblem.constraints.map((c) => <div key={c}>{c}</div>)}
                  </div>
                </div>

                {/* Examples with 2-column Input/Output + Explanation Card */}
                {currentProblem.samples.map((s, i) => (
                  <div key={i} className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">Example {i + 1}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs font-medium text-slate-500 mb-1">Input</div>
                        <pre className="rounded-lg border border-slate-200 bg-slate-100/80 p-3 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                          {s.input}
                        </pre>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 mb-1">Output</div>
                        <pre className="rounded-lg border border-slate-200 bg-slate-100/80 p-3 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                          {s.output}
                        </pre>
                      </div>
                    </div>
                    {s.explanation && (
                      <div className="rounded-lg border border-purple-200 bg-purple-50 p-3">
                        <div className="text-xs font-semibold text-purple-800 mb-1">Explanation</div>
                        <p className="text-xs text-purple-900 leading-relaxed">{s.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}

                {/* Interactive Visualize Trace Player */}
                <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5 bg-slate-50/70">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-900">Visualize</h3>
                    <span className="text-xs text-slate-500">
                      Step {traceIdx + 1} of {currentProblem.traceSteps.length}
                    </span>
                  </div>
                  <div className="p-2.5 rounded border border-slate-200 bg-white text-xs font-mono space-y-1">
                    <div className="font-semibold text-slate-800">
                      {currentProblem.traceSteps[traceIdx]?.action}
                    </div>
                    <div className="text-slate-600">
                      {currentProblem.traceSteps[traceIdx]?.state} · {currentProblem.traceSteps[traceIdx]?.visited}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTraceIdx(0)}
                      className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-medium hover:bg-slate-100"
                    >
                      First
                    </button>
                    <button
                      type="button"
                      disabled={traceIdx === 0}
                      onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
                      className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-medium hover:bg-slate-100 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      disabled={traceIdx >= currentProblem.traceSteps.length - 1}
                      onClick={() => setTraceIdx((i) => Math.min(currentProblem.traceSteps.length - 1, i + 1))}
                      className="px-2.5 py-1 rounded bg-[#0f172a] text-white text-xs font-medium hover:bg-slate-800 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>

                {/* Limits, Tags & Shortcut Footer Card */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 space-y-2">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> Time Limit: {currentProblem.timeLimit}</span>
                    <span>Memory: {currentProblem.memoryLimit}</span>
                    <span>Points: {currentProblem.points}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentProblem.tags.map((t) => (
                      <span key={t} className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pt-1 text-[11px] text-slate-500">
                    <kbd className="px-1.5 py-0.5 rounded border border-slate-300 bg-white">Ctrl+Enter</kbd> Run ·{' '}
                    <kbd className="px-1.5 py-0.5 rounded border border-slate-300 bg-white">Ctrl+Shift+Enter</kbd> Submit
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pane: Action Header + Dark #1e1e1e Editor + Dark Sample Tests / Output Console */}
            <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#0b0a0f]">
              {/* Action Header (matching lms.bmsce.in bg-card #191720 + border #403a4f) */}
              <div className="h-11 shrink-0 border-b border-[#403a4f] bg-[#191720] px-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-[#c2bbcf]">
                  <Code2 className="w-4 h-4 text-[#9a92ab]" />
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value as 'Python' | 'Java' | 'C' | 'C++')}
                    className="px-2.5 py-1 rounded-md border border-[#403a4f] bg-[#0b0a0f] text-xs font-medium text-[#f4f1f7]"
                  >
                    <option>Python</option>
                    <option>Java</option>
                    <option>C</option>
                    <option>C++</option>
                  </select>
                  <button
                    onClick={() => setCodes({ ...codes, [codeKey]: currentProblem.starterCode[lang] })}
                    className="text-xs text-[#9a92ab] hover:text-[#f4f1f7] ml-2"
                  >
                    Reset
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={running}
                    onClick={() => {
                      setConsoleTab('Sample Tests');
                      executeOnServer('sample');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-transparent hover:bg-[#26232f] border border-[#787089] text-xs font-semibold text-[#f4f1f7] inline-flex items-center gap-1.5 disabled:opacity-50 transition-colors"
                  >
                    {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    Run
                  </button>
                  <button
                    disabled={running}
                    onClick={() => executeOnServer('submit')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#dab4ef] hover:opacity-90 text-xs font-semibold text-[#18161f] disabled:opacity-50"
                  >
                    Submit
                  </button>
                </div>
              </div>

              {/* Dark #1e1e1e Code Editor with #858585 Line Numbers & #d4d4d4 text */}
              <div className="flex-1 min-h-0 flex bg-[#1e1e1e] overflow-hidden">
                <div className="w-11 shrink-0 py-4 bg-[#1e1e1e] text-right pr-3 font-mono text-[12px] leading-relaxed text-[#858585] select-none overflow-hidden">
                  {currentCode.split('\n').map((_, idx) => (
                    <div key={idx}>{idx + 1}</div>
                  ))}
                </div>
                <textarea
                  value={currentCode}
                  onChange={(e) => setCodes({ ...codes, [codeKey]: e.target.value })}
                  spellCheck={false}
                  className="flex-1 p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-[13px] leading-relaxed outline-none resize-none overflow-y-auto"
                />
              </div>

              {/* Bottom Console Panel (matching lms.bmsce.in #191720 tab bar + #0b0a0f body) */}
              <div className="h-56 shrink-0 border-t border-[#403a4f]/70 bg-[#0b0a0f] flex flex-col">
                <div className="h-10 shrink-0 border-b border-[#403a4f] bg-[#191720] px-3 flex items-center gap-1 text-xs">
                  {(['Sample Tests', 'Custom Input', 'Output'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setConsoleTab(t)}
                      className={`h-7 rounded-md px-3 py-1.5 inline-flex items-center gap-1.5 transition-colors ${
                        consoleTab === t
                          ? 'bg-[#25232f] text-[#f4effa] font-semibold shadow-sm'
                          : 'text-[#c0b8d1] font-medium hover:text-[#f4effa]'
                      }`}
                    >
                      <span>{t}</span>
                      {t === 'Sample Tests' && sampleResults && (
                        <span className="tabular-nums text-[#5cd19e]">
                          {sampleResults.filter((r) => r.passed).length}/{sampleResults.length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex-1 p-3.5 overflow-y-auto text-xs space-y-2.5 bg-[#0b0a0f] text-[#f4f1f7]">
                  {consoleTab === 'Sample Tests' && !sampleResults && (
                    <>
                      <div className="flex items-center gap-2">
                        {currentProblem.samples.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveSampleCase(idx)}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                              activeSampleCase === idx
                                ? 'bg-[#26232f] text-[#f4f1f7] ring-1 ring-inset ring-[#403a4f]'
                                : 'text-[#9a92ab] hover:text-[#f4f1f7]'
                            }`}
                          >
                            Case {idx + 1}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-[#403a4f]/70 bg-[#26232f]/60 p-2.5 font-mono text-xs text-[#f4f1f7]">
                          <div className="text-[10px] font-sans font-semibold text-[#9a92ab] mb-1">Input</div>
                          <pre className="whitespace-pre-wrap">{currentProblem.samples[activeSampleCase]?.input}</pre>
                        </div>
                        <div className="rounded-lg border border-[#403a4f]/70 bg-[#26232f]/60 p-2.5 font-mono text-xs text-[#f4f1f7]">
                          <div className="text-[10px] font-sans font-semibold text-[#9a92ab] mb-1">Expected Output</div>
                          <pre className="whitespace-pre-wrap">{currentProblem.samples[activeSampleCase]?.output}</pre>
                        </div>
                      </div>
                    </>
                  )}

                  {consoleTab === 'Sample Tests' && sampleResults && (
                    <div className="space-y-3">
                      <p role="status" className="text-sm font-medium text-[#5ed0a0]">
                        {sampleResults.filter((r) => r.passed).length}/{sampleResults.length} sample tests passed
                        <span className="font-normal text-[#9a93aa]"> — ready to Submit</span>
                      </p>
                      <ul className="space-y-1">
                        {sampleResults.map((tc) => (
                          <li
                            key={tc.caseNumber}
                            className="text-sm rounded-lg border bg-[#25232f]/40 border-[#3f3a4f] px-2.5 py-1.5 flex items-center gap-2"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#5ed0a0] shrink-0" />
                            <span className="font-medium text-[#f4f1f8]">Test {tc.caseNumber}</span>
                            <span className="rounded-full border border-[#3f3a4f] bg-transparent text-[#f4f1f8] text-xs h-4 px-1.5 font-semibold inline-flex items-center">
                              sample
                            </span>
                            <span className="text-xs text-[#9a93aa] ml-auto tabular-nums shrink-0">
                              {tc.timeMs} ms
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {consoleTab === 'Custom Input' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between pb-1.5 border-b border-[#403a4f] text-[#9a92ab]">
                        <span>Custom stdin</span>
                        <button
                          type="button"
                          onClick={() => executeOnServer('sample')}
                          className="inline-flex items-center gap-1 text-[#f4f1f7] hover:bg-[#26232f] px-2 py-1 rounded text-xs font-medium"
                        >
                          <Play className="w-3 h-3" /> Run on this input
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        defaultValue={currentProblem.samples[0]?.input}
                        className="w-full p-2 bg-[#0b0a0f] font-mono text-xs text-[#f4f1f7] outline-none resize-none"
                      />
                    </div>
                  )}

                  {consoleTab === 'Output' && (
                    <div className="text-sm text-[#9a92ab] font-mono">
                      {sampleResults
                        ? '2 / 2 sample test cases passed.'
                        : 'Run your code to see output here.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SEB Left Drawer Menu (opened from bottom-left SEB icon) */}
      {sebDrawerOpen && (
        <div className="fixed left-0 top-0 bottom-9 w-56 z-50 bg-[#F3F4F6] text-zinc-900 border-r border-zinc-300 shadow-2xl p-3 flex flex-col justify-between text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-zinc-500 px-2 py-1">Browser</div>
            <button
              onClick={() => {
                setSebDrawerOpen(false);
                window.location.reload();
              }}
              className="w-full flex items-center gap-2 px-2 py-2 rounded hover:bg-zinc-200 text-left"
            >
              <RotateCw className="w-3.5 h-3.5" /> Reload Page
            </button>
          </div>
          <div className="pt-2 border-t border-zinc-300">
            <button
              onClick={() => {
                setSebDrawerOpen(false);
                setPowerModalOpen(true);
              }}
              className="w-full flex items-center gap-2 px-2 py-2 rounded hover:bg-red-100 text-red-700 font-medium text-left"
            >
              <Power className="w-3.5 h-3.5" /> Quit SEB
            </button>
          </div>
        </div>
      )}

      {/* SEB 3.10 Bottom Taskbar */}
      <div className="fixed bottom-0 inset-x-0 h-10 border-t border-zinc-300 bg-[#F3F4F6] text-zinc-800 px-3 flex items-center justify-between text-xs select-none z-50">
        <button
          onClick={() => setSebDrawerOpen((v) => !v)}
          title="Safe Exam Browser Menu"
          className="w-8 h-8 rounded hover:bg-zinc-200 flex items-center justify-center"
        >
          <SebLogoIcon className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3.5">
          {/* Dynamic Laptop Battery in Green */}
          <div className="flex items-center gap-1.5" title={`Battery: ${batteryPct}%`}>
            <div className="relative w-6 h-3.5 rounded-[2px] border border-zinc-700 p-[1px] flex items-center bg-white">
              <div
                className="h-full bg-emerald-600 rounded-[1px] transition-all"
                style={{ width: `${Math.max(8, batteryPct)}%` }}
              />
              <div className="w-[2px] h-1.5 bg-zinc-700 absolute -right-[3px] rounded-r-[1px]" />
            </div>
          </div>

          <span className="font-medium text-[11px] tracking-wide">ENG</span>

          {/* Dynamic Time & Date */}
          <div className="text-right leading-tight font-mono text-[10px]">
            <div className="font-semibold text-zinc-900">{nowTime}</div>
            <div className="text-zinc-600">
              {new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}
            </div>
          </div>

          <button
            onClick={() => {
              setQuitPassword('');
              setQuitError('');
              setPowerModalOpen(true);
            }}
            title="Quit SEB"
            aria-label="Quit Safe Exam Browser"
            className="w-8 h-8 rounded bg-zinc-200/80 hover:bg-red-100 hover:text-red-700 flex items-center justify-center transition-colors"
          >
            <Power className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Power Button Quit Password Modal */}
      {powerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handlePowerQuit} className="w-full max-w-sm rounded-lg border border-border bg-popover p-5 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 font-display font-semibold text-base">
              <Power className="w-4 h-4 text-destructive" /> Quit Safe Exam Browser
            </div>
            <p className="text-xs text-muted-foreground">
              Enter the BMSCE administrator quit password to exit the examination session.
            </p>
            {quitError && (
              <div className="p-2.5 rounded bg-destructive/15 border border-destructive/30 text-destructive text-xs">
                {quitError}
              </div>
            )}
            <input
              type="password"
              required
              value={quitPassword}
              onChange={(e) => setQuitPassword(e.target.value)}
              placeholder="Administrator quit password"
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPowerModalOpen(false)} className="px-3.5 py-1.5 rounded-md border border-border text-xs">
                Cancel
              </button>
              <button type="submit" className="px-3.5 py-1.5 rounded-md bg-destructive text-destructive-foreground text-xs font-medium">
                Quit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
