import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Loader2,
  Lock,
  Play,
  Power,
  RotateCw,
  Terminal,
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
  const [secondsLeft, setSecondsLeft] = useState(3 * 3600 - 80);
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
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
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
    <div className="fixed inset-0 z-50 bg-background text-foreground flex flex-col overflow-y-auto">
      {/* Top Bar: Section B shows ONLY 1..6 centered + timer + Finish */}
      {section === 'A' ? (
        <div className="shrink-0 border-b border-border bg-card px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <span className="font-semibold text-sm">Question {mcqIdx + 1} of {CONTEST_MCQS.length}</span>
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
              <Clock className="w-3.5 h-3.5" /> {formatTimer(secondsLeft)}
            </span>
          </div>
        </div>
      ) : (
        <div className="shrink-0 border-b border-border bg-card px-4 sm:px-6 py-2.5 grid grid-cols-3 items-center">
          <div />
          {/* Centered 1, 2, 3, 4, 5, 6 */}
          <div className="flex items-center justify-center gap-2">
            {EXAM_CODING_PROBLEMS.map((p, idx) => (
              <button
                key={p.slug}
                onClick={() => {
                  setCodeIdx(idx);
                  setSampleResults(null);
                  setSubmitView(null);
                }}
                className={`w-9 h-9 rounded-md text-sm font-mono font-semibold border flex items-center justify-center transition-colors ${
                  idx === codeIdx
                    ? 'bg-primary text-primary-foreground border-primary'
                    : submittedProblems[p.slug]
                    ? 'bg-success/20 text-success border-success/40'
                    : 'bg-secondary/40 border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          {/* Right: Timer + Finish */}
          <div className="flex items-center justify-end gap-3">
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" /> {formatTimer(secondsLeft)}
            </span>
            <button
              onClick={handleFinish}
              className="px-4 py-1.5 rounded-md bg-success text-success-foreground text-xs font-semibold hover:opacity-90"
            >
              Finish
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto pb-24">
        {examFinishedScreen ? (
          <div className="max-w-lg mx-auto my-12 rounded-xl border border-border bg-card p-8 text-center space-y-5 shadow-xl">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold">Examination Submitted</h2>
              <p className="text-xs text-muted-foreground">
                Your 20 MCQ responses and coding submissions have been saved. Safe Exam Browser is ready to close.
              </p>
            </div>
            <button
              onClick={handleExitAfterFinish}
              className="px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 inline-flex items-center gap-2"
            >
              <Power className="w-4 h-4" /> Close Safe Exam Browser
            </button>
          </div>
        ) : section === 'A' ? (
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="rounded-lg border border-border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-primary">
                  Question {mcqIdx + 1} of {CONTEST_MCQS.length}
                </span>
                <span className="text-muted-foreground">
                  Answered {Object.keys(mcqAnswers).length} / {CONTEST_MCQS.length} · {currentMcq.section}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${((mcqIdx + 1) / CONTEST_MCQS.length) * 100}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {CONTEST_MCQS.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setMcqIdx(idx)}
                    className={`w-7 h-7 rounded text-xs font-mono border transition-colors ${
                      idx === mcqIdx
                        ? 'bg-primary text-primary-foreground border-primary'
                        : mcqAnswers[q.id]
                        ? 'bg-success/20 text-success border-success/40'
                        : 'bg-secondary/40 border-border text-muted-foreground'
                    }`}
                  >
                    {q.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold">
                {currentMcq.id}. {currentMcq.question}
              </h2>
              {currentMcq.code && (
                <pre className="p-4 rounded-md bg-background border border-border font-mono text-xs overflow-x-auto">
                  {currentMcq.code}
                </pre>
              )}

              <div className="space-y-2.5">
                {currentMcq.options.map((opt) => {
                  const selected = mcqAnswers[currentMcq.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setMcqAnswers({ ...mcqAnswers, [currentMcq.id]: opt.key })}
                      className={`w-full text-left p-3.5 rounded-lg border text-sm flex items-center gap-3 transition-colors ${
                        selected
                          ? 'border-primary bg-primary/15 text-foreground font-medium'
                          : 'border-border bg-secondary/20 hover:bg-secondary/50'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-mono flex items-center justify-center border shrink-0 ${
                          selected ? 'bg-primary text-primary-foreground border-primary' : 'border-border'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <button
                  disabled={mcqIdx === 0}
                  onClick={() => setMcqIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-md border border-border text-xs font-medium disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>

                {mcqIdx < CONTEST_MCQS.length - 1 ? (
                  <button
                    onClick={() => setMcqIdx((i) => Math.min(CONTEST_MCQS.length - 1, i + 1))}
                    className="px-5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1 hover:opacity-90"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setConfirmSubmitA(true)}
                    className="px-5 py-2 rounded-md bg-success text-success-foreground text-xs font-semibold hover:opacity-90"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>

            {confirmSubmitA && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="w-full max-w-md rounded-lg border border-border bg-popover p-6 space-y-4">
                  <h3 className="font-display font-semibold text-lg">Confirm Quiz Submission</h3>
                  <p className="text-xs text-muted-foreground">
                    You have answered <strong>{Object.keys(mcqAnswers).length} of 20</strong> MCQs. Next, you will open the 6 coding problems.
                  </p>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setConfirmSubmitA(false)} className="px-4 py-2 rounded-md border border-border text-xs">
                      Review Answers
                    </button>
                    <button onClick={handleConfirmSectionA} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium">
                      Confirm &amp; Start Coding
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : submitView ? (
          /* Two-Column Split Screen on Submit Solution: Left = 12 Test Cases vertically, Right = Submitted Code + Back to Editing + Finish */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 rounded-lg border border-border bg-card p-5 space-y-3 max-h-[78vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h2 className="font-display font-semibold text-base">Test Cases (1–12)</h2>
                <span className="text-xs font-mono font-semibold">
                  {submitView.results.filter((r) => r.passed).length} / {submitView.results.length} Passed
                </span>
              </div>
              <div className="space-y-2.5">
                {submitView.results.map((tc) => (
                  <div
                    key={tc.caseNumber}
                    className={`p-3 rounded-lg border text-xs space-y-1 ${
                      tc.passed
                        ? 'border-success/35 bg-success/10'
                        : 'border-destructive/35 bg-destructive/10'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className={`inline-flex items-center gap-1.5 ${tc.passed ? 'text-success' : 'text-destructive'}`}>
                        {tc.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        Test Case {tc.caseNumber}
                      </span>
                      <span className={tc.passed ? 'text-success' : 'text-destructive'}>
                        {tc.status} · {tc.timeMs} ms
                      </span>
                    </div>
                    {tc.error && (
                      <pre className="text-[11px] font-mono text-destructive whitespace-pre-wrap">{tc.error}</pre>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 rounded-lg border border-border bg-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <h2 className="font-display font-semibold text-base">Submitted Code ({lang})</h2>
                  <span className="text-xs text-muted-foreground">Question {codeIdx + 1}</span>
                </div>
                <pre className="p-4 rounded-md border border-border bg-background font-mono text-xs overflow-x-auto max-h-[58vh] overflow-y-auto leading-relaxed">
                  {submitView.submittedCode}
                </pre>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
                <button
                  onClick={() => setSubmitView(null)}
                  className="px-4 py-2 rounded-md border border-border bg-secondary hover:bg-secondary/80 text-xs font-medium"
                >
                  Back to Editing
                </button>
                <button
                  onClick={handleFinish}
                  className="px-5 py-2 rounded-md bg-success text-success-foreground text-xs font-semibold hover:opacity-90"
                >
                  Finish
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Coding Editor View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Pane: Problem Description */}
            <div className="lg:col-span-5 rounded-lg border border-border bg-card p-5 space-y-4 max-h-[78vh] overflow-y-auto">
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Question {codeIdx + 1} of 6</span>
                  <span>{currentProblem.timeLimit} · {currentProblem.memoryLimit} · {currentProblem.points} pts</span>
                </div>
                <h2 className="font-display text-xl font-semibold mt-1">{currentProblem.title}</h2>
              </div>

              <p className="text-sm leading-relaxed">{currentProblem.statement}</p>

              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Input Format</div>
                <p className="text-xs text-muted-foreground">{currentProblem.inputFormat}</p>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Output Format</div>
                <p className="text-xs text-muted-foreground">{currentProblem.outputFormat}</p>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Constraints</div>
                <ul className="list-disc list-inside text-xs font-mono text-muted-foreground">
                  {currentProblem.constraints.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sample Test Cases</div>
                {currentProblem.samples.map((s, i) => (
                  <div key={i} className="p-3 rounded bg-secondary/30 font-mono text-xs space-y-1">
                    <div><strong>Sample {i + 1} Input:</strong>{'\n'}{s.input}</div>
                    <div><strong>Sample {i + 1} Output:</strong>{'\n'}{s.output}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Pane: Code Editor + Vertically Stacked Sample Test Cases */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="rounded-lg border border-border bg-card p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value as 'Python' | 'Java' | 'C' | 'C++')}
                    className="px-2.5 py-1.5 rounded border border-border bg-background text-xs font-medium"
                  >
                    <option>Python</option>
                    <option>Java</option>
                    <option>C</option>
                    <option>C++</option>
                  </select>
                  <button
                    onClick={() => setCodes({ ...codes, [codeKey]: currentProblem.starterCode[lang] })}
                    className="text-xs text-muted-foreground hover:text-foreground"
                  >
                    Reset starter code
                  </button>
                </div>

                <textarea
                  rows={14}
                  value={currentCode}
                  onChange={(e) => setCodes({ ...codes, [codeKey]: e.target.value })}
                  className="w-full p-3 rounded-md border border-border bg-background font-mono text-xs leading-relaxed outline-none focus:ring-1 focus:ring-primary"
                />

                <div className="flex justify-end gap-2">
                  <button
                    disabled={running}
                    onClick={() => executeOnServer('sample')}
                    className="px-4 py-2 rounded-md border border-border bg-secondary hover:bg-secondary/80 text-xs font-medium inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    Submit Code
                  </button>
                  <button
                    disabled={running}
                    onClick={() => executeOnServer('submit')}
                    className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 disabled:opacity-50"
                  >
                    Submit
                  </button>
                </div>
              </div>

              {/* Sample Test Cases: Vertically stacked one below the other */}
              <div className="rounded-lg border border-border bg-card p-4 space-y-2.5">
                <div className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" /> Sample Test Cases
                </div>

                {!sampleResults ? (
                  <div className="text-xs text-muted-foreground">
                    Click &quot;Submit Code&quot; to run the 2 sample test cases, or &quot;Submit&quot; to run all 12 test cases.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {sampleResults.map((tc) => (
                      <div
                        key={tc.caseNumber}
                        className={`p-3 rounded-md border text-xs space-y-1 ${
                          tc.passed ? 'border-success/35 bg-success/10' : 'border-destructive/35 bg-destructive/10'
                        }`}
                      >
                        <div className={`flex items-center justify-between font-semibold ${tc.passed ? 'text-success' : 'text-destructive'}`}>
                          <span>Sample Test Case {tc.caseNumber}</span>
                          <span>{tc.status} · {tc.timeMs} ms</span>
                        </div>
                        {tc.input && <div className="font-mono text-muted-foreground">Input: {tc.input.replace(/\n/g, ' | ')}</div>}
                        {tc.expected && <div className="font-mono">Expected: {tc.expected.replace(/\n/g, ' | ')}</div>}
                        <div className="font-mono">Your Output: {tc.actual ? tc.actual.replace(/\n/g, ' | ') : '(empty)'}</div>
                        {tc.error && <pre className="font-mono text-destructive whitespace-pre-wrap">{tc.error}</pre>}
                      </div>
                    ))}
                  </div>
                )}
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

          {/* Common LAN / Ethernet Connected Icon (Monitor + RJ45 Cable) */}
          <span title="Connected to Common LAN" className="inline-flex items-center text-zinc-800">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5H4a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 17h12" />
              <path d="M7.5 17v3M11.5 17v3M6 20h7" />
              <rect x="16" y="2.5" width="5.5" height="6.5" rx="1" />
              <line x1="16" y1="5" x2="21.5" y2="5" />
              <line x1="17.8" y1="3.7" x2="17.8" y2="4.1" />
              <line x1="19.7" y1="3.7" x2="19.7" y2="4.1" />
              <line x1="18.75" y1="9" x2="18.75" y2="21" />
            </svg>
          </span>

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
