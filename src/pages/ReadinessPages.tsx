import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, Send, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const LAB_TABS = [
  { label: 'Overview', to: '/placement/me/irs' },
  { label: 'Verification Lab', to: '/placement/me/irs/verification' },
  { label: 'Coding Arena', to: '/placement/me/irs/arena' },
  { label: 'App Arena', to: '/placement/me/irs/app-arena' },
  { label: 'Spec Studio', to: '/placement/me/irs/spec' },
  { label: 'Design Round', to: '/placement/me/irs/design' },
  { label: 'Security & AI', to: '/placement/me/irs/security' },
];

function ReadinessSubNav() {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-wrap gap-1.5 pb-4 border-b border-border mb-6">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground self-center mr-2">
        Readiness labs
      </span>
      {LAB_TABS.map((t) => (
        <Link
          key={t.to}
          to={t.to}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            pathname === t.to
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}

export function IrsOverviewPage() {
  const { notify } = useApp();
  const [showProvenance, setShowProvenance] = useState(true);
  const [showNarrative, setShowNarrative] = useState(true);

  const pillars = [
    { name: 'AI Leverage & Orchestration', weight: '16%', to: '/placement/me/irs/arena' },
    { name: 'Verification & Critical Review', weight: '18%', to: '/placement/me/irs/verification' },
    { name: 'Specification & Context Engineering', weight: '12%', to: '/placement/me/irs/spec' },
    { name: 'System & Solution Design', weight: '14%', to: '/placement/me/irs/design' },
    { name: 'Domain / Vertical Depth', weight: '12%', to: '/placement/me/competency' },
    { name: 'Engineering Craft', weight: '10%', to: '/placement/me/irs/arena' },
    { name: 'Communication & Collaboration', weight: '10%', to: '/placement/me/irs/spec' },
    { name: 'Security & Responsible-AI', weight: '8%', to: '/placement/me/irs/security' },
  ];

  return (
    <div>
      <ReadinessSubNav />
      <div className="space-y-6">
        <div className="rounded-lg border border-border bg-card p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-muted-foreground">Industry Readiness Score (IRS)</div>
            <div className="text-3xl font-display font-bold mt-1">62 / 100 · <span className="text-primary">Proficient</span></div>
            <div className="text-xs text-muted-foreground mt-1">Low confidence · Verified · 1 / 8 assessed</div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-secondary/25 space-y-2 text-xs">
            <div className="font-semibold">Share with employers (Private)</div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showProvenance} onChange={(e) => setShowProvenance(e.target.checked)} className="accent-primary" />
              Show evidence & provenance
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showNarrative} onChange={(e) => setShowNarrative(e.target.checked)} className="accent-primary" />
              Show readiness narrative
            </label>
            <button
              onClick={() => notify('IRS Published', 'Employer readiness link is now public.')}
              className="w-full py-1.5 rounded bg-primary text-primary-foreground font-medium"
            >
              Publish
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p) => (
            <Link key={p.name} to={p.to} className="p-4 rounded-lg border border-border bg-card hover:border-primary/40">
              <div className="text-xs text-primary font-mono">{p.weight}</div>
              <div className="font-medium text-sm mt-1">{p.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VerificationLabPage() {
  const [gateOpen, setGateOpen] = useState(false);
  const { notify } = useApp();

  return (
    <div>
      <ReadinessSubNav />
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-semibold">Verification Lab</h1>
        <p className="text-sm text-muted-foreground">Review AI-generated Pull Requests to catch planted defects, race conditions, and edge-case bugs.</p>
        <div className="p-5 rounded-lg border border-border bg-card flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-primary font-medium">Intermediate · Python · Distributed Systems</div>
            <div className="font-semibold text-base mt-0.5">PR #418: Idempotent Payment Webhook Handler (3 planted defects)</div>
          </div>
          <button
            onClick={() => setGateOpen(true)}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
          >
            Review
          </button>
        </div>

        {gateOpen && (
          <div className="p-6 rounded-lg border border-warning/40 bg-warning/10 space-y-3">
            <div className="font-semibold text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-warning" /> Proctored Full-Screen Gate · 20 minutes
            </div>
            <p className="text-xs text-muted-foreground">
              Continuous session monitoring is active during this verification round.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setGateOpen(false)} className="px-3 py-1.5 rounded border border-border text-xs">Back to lab</button>
              <button
                onClick={() => {
                  setGateOpen(false);
                  notify('Verification round started', 'PR #418 workspace initialized.');
                }}
                className="px-3 py-1.5 rounded bg-primary text-primary-foreground text-xs font-medium"
              >
                Enter secure round
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CodingArenaPage() {
  const [openIde, setOpenIde] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([
    { role: 'Agent', text: 'Ready to assist. Ask for a plan, edge-case review, or Auto-fix.' },
  ]);
  const { notify } = useApp();

  if (openIde) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-2.5">
          <button onClick={() => setOpenIde(false)} className="text-xs text-primary hover:underline">Exit Arena</button>
          <span className="text-sm font-semibold">AI Coding Arena · Rate Limiter Service</span>
          <span className="text-xs text-success flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Integrity 100%</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-3 rounded-lg border border-border bg-card p-4 space-y-3 text-xs">
            <div className="font-semibold">The spec</div>
            <p className="text-muted-foreground">Implement a thread-safe sliding window rate limiter supporting burst credits.</p>
            <div className="font-semibold pt-2">Sample tests</div>
            <pre className="p-2 rounded bg-secondary/40 font-mono">allow("u1", t=100) == True</pre>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-card p-3 space-y-3">
            <div className="text-xs font-mono text-muted-foreground">limiter.py</div>
            <textarea
              rows={12}
              defaultValue={'class RateLimiter:\n    def allow(self, user_id: str, ts: int) -> bool:\n        return True'}
              className="w-full p-3 rounded border border-border bg-background font-mono text-xs"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => notify('Tests passed', '3 / 3 sample tests passed.')} className="px-3 py-1.5 rounded border border-border text-xs">Run</button>
              <button onClick={() => notify('Submitted', 'AI Coding Arena solution evaluated.')} className="px-3 py-1.5 rounded bg-primary text-primary-foreground text-xs font-medium">Submit</button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-border bg-card p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-primary" /> Agent</span>
                <span className="text-muted-foreground">Default model</span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                {messages.map((m, i) => (
                  <div key={i} className="p-2.5 rounded bg-secondary/40">
                    <strong>{m.role}:</strong> {m.text}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask, plan, or instruct..."
                className="flex-1 px-2.5 py-1.5 rounded border border-border bg-background text-xs"
              />
              <button
                onClick={() => {
                  if (!prompt.trim()) return;
                  setMessages((prev) => [...prev, { role: 'You', text: prompt }, { role: 'Agent', text: 'Use a deque per user_id and evict timestamps older than ts - window_ms.' }]);
                  setPrompt('');
                }}
                className="px-2.5 py-1.5 rounded bg-primary text-primary-foreground text-xs"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ReadinessSubNav />
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-semibold">Coding Arena</h1>
        <div className="p-5 rounded-lg border border-border bg-card flex items-center justify-between">
          <div>
            <div className="font-semibold text-base">Sliding Window Rate Limiter Service</div>
            <div className="text-xs text-muted-foreground mt-1">AI-assisted 3-pane IDE · 45 minutes</div>
          </div>
          <button onClick={() => setOpenIde(true)} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium">
            Open
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppArenaPage() {
  return (
    <div>
      <ReadinessSubNav />
      <div className="max-w-lg mx-auto py-12 text-center rounded-lg border border-border bg-card p-8 space-y-3">
        <Lock className="w-8 h-8 text-warning mx-auto" />
        <h1 className="font-display text-xl font-semibold">AI app challenge is restricted</h1>
        <p className="text-xs text-muted-foreground">
          Your account is not on the App Arena authorized list. Contact your placement coordinator for cohort access.
        </p>
      </div>
    </div>
  );
}

export function SpecStudioPage() {
  const { notify } = useApp();
  return (
    <div>
      <ReadinessSubNav />
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-semibold">Spec Studio</h1>
        <div className="p-5 rounded-lg border border-border bg-card flex items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-base">Campus Ride-Sharing Dispatch Specification</div>
            <div className="text-xs text-muted-foreground mt-1">Convert an ambiguous product prompt into an engineering spec · 30 minutes</div>
          </div>
          <button
            onClick={() => notify('Spec Studio', 'Entered secure 30-minute specification exercise.')}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
          >
            Write spec
          </button>
        </div>
      </div>
    </div>
  );
}

export function DesignRoundPage() {
  const { notify } = useApp();
  return (
    <div>
      <ReadinessSubNav />
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-semibold">Design Round</h1>
        <div className="p-5 rounded-lg border border-border bg-card flex items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-base">Multi-Region Notification Fan-Out Architecture</div>
            <div className="text-xs text-muted-foreground mt-1">Adaptive system design interview · Trade-off analysis</div>
          </div>
          <button
            onClick={() => notify('Design Round', 'Adaptive system design round initialized.')}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
          >
            Start round
          </button>
        </div>
      </div>
    </div>
  );
}

export function SecurityAiPage() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const { notify } = useApp();

  const scenarios = [
    {
      id: 1,
      tag: 'Prompt Injection',
      code: 'prompt = f"Summarize user bio: {user_input}"',
      options: ['Delimit untrusted input & enforce strict output schema', 'Use a larger temperature parameter', 'Base64 encode the system prompt'],
    },
    {
      id: 2,
      tag: 'Unsafe Code',
      code: 'cursor.execute("SELECT * FROM users WHERE id = " + req.id)',
      options: ['Use parameterized queries', 'Strip spaces from req.id', 'Switch to HTTP POST'],
    },
    {
      id: 3,
      tag: 'Secret Leakage',
      code: 'console.log("Auth header:", process.env.API_SECRET)',
      options: ['Redact credentials from telemetry & rotate key', 'Only log in staging', 'Minify the bundle'],
    },
  ];

  return (
    <div>
      <ReadinessSubNav />
      {!started ? (
        <div className="space-y-4">
          <h1 className="font-display text-2xl font-semibold">Security & AI</h1>
          <div className="p-5 rounded-lg border border-border bg-card flex items-center justify-between">
            <div>
              <div className="font-semibold text-base">AI Safety & Secure Code Review (3 Scenarios)</div>
              <div className="text-xs text-muted-foreground mt-1">Identify prompt injection, SQLi, and secret exposure risks.</div>
            </div>
            <button onClick={() => setStarted(true)} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium">
              Start
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setStarted(false)} className="text-xs text-primary hover:underline">Exit</button>
            <button
              onClick={() => {
                notify('Submitted', `Evaluated ${Object.keys(answers).length} / 3 security scenarios.`);
                setStarted(false);
              }}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
            >
              Submit ({Object.keys(answers).length}/3)
            </button>
          </div>
          {scenarios.map((s) => (
            <div key={s.id} className="p-5 rounded-lg border border-border bg-card space-y-3">
              <span className="px-2 py-0.5 rounded bg-warning/15 text-warning text-xs font-medium">{s.tag}</span>
              <pre className="p-3 rounded bg-background border border-border font-mono text-xs overflow-x-auto">{s.code}</pre>
              <div className="space-y-2">
                {s.options.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="radio"
                      name={`sc-${s.id}`}
                      checked={answers[s.id] === opt}
                      onChange={() => setAnswers({ ...answers, [s.id]: opt })}
                      className="accent-primary"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
