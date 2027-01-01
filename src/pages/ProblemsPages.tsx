import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Flame,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Star,
  Terminal,
} from 'lucide-react';
import { PROBLEMS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function ProblemsListPage() {
  const { xp, streak, starredProblems, toggleStarProblem } = useApp();
  const [classicView, setClassicView] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'Roadmap' | 'Grid'>('Roadmap');
  const [diffFilter, setDiffFilter] = useState('All');

  const filtered = PROBLEMS.filter((p) => diffFilter === 'All' || p.difficulty === diffFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Assigned problems</h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
            <span className="inline-flex items-center gap-1 text-warning"><Flame className="w-3.5 h-3.5" /> {streak}d streak</span>
            <span>Level 8 · Architect {xp.toLocaleString()} XP</span>
            <span>3 this week</span>
            <span>Badges (3 earned)</span>
          </div>
        </div>
        <button
          onClick={() => setClassicView((v) => !v)}
          className="px-3.5 py-2 rounded-md border border-border bg-card hover:bg-secondary text-xs font-medium"
        >
          {classicView ? 'Focus view' : 'Classic view'}
        </button>
      </div>

      {!classicView ? (
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <h2 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-warning fill-warning/30" /> Revision list ({starredProblems.length} starred)
            </h2>
            <div className="divide-y divide-border">
              {PROBLEMS.filter((p) => starredProblems.includes(p.slug)).map((p) => (
                <div key={p.slug} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <Link to={`/problems/${p.slug}`} className="font-medium text-sm hover:text-primary">
                      {p.title}
                    </Link>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.difficulty} · {p.topic}</div>
                  </div>
                  <Link
                    to={`/problems/${p.slug}/solve`}
                    className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium"
                  >
                    Solve
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-5">
            <h2 className="font-semibold text-sm mb-3">Recommended next</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROBLEMS.map((p) => (
                <div key={p.slug} className="p-4 rounded-lg border border-border bg-secondary/20 flex items-center justify-between gap-3">
                  <div>
                    <Link to={`/problems/${p.slug}`} className="font-medium text-sm hover:text-primary">
                      {p.title}
                    </Link>
                    <div className="text-xs text-muted-foreground mt-1">{p.difficulty} · {p.topic} · +{p.xp} XP</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleStarProblem(p.slug)} title="Star for revision">
                      <Star className={`w-4 h-4 ${starredProblems.includes(p.slug) ? 'text-warning fill-warning' : 'text-muted-foreground'}`} />
                    </button>
                    <Link to={`/problems/${p.slug}/solve`} className="px-3 py-1.5 rounded-md border border-border hover:bg-secondary text-xs font-medium">
                      Solve
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {(['Roadmap', 'Grid'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setLayoutMode(m)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    layoutMode === m ? 'bg-primary text-primary-foreground' : 'bg-card border border-border'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md border border-border bg-background text-xs"
            >
              <option value="All">Difficulty: All</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm">Previous CIE-3 TEST Problems for Practice</h2>
              <span className="text-xs text-muted-foreground">1 of 4 solved</span>
            </div>
            <div className={layoutMode === 'Grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-2'}>
              {filtered.map((p) => (
                <Link
                  key={p.slug}
                  to={`/problems/${p.slug}`}
                  className="p-3.5 rounded-md border border-border bg-secondary/20 hover:border-primary/40 flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-medium">{p.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.difficulty} · {p.topic} · Acceptance {p.acceptance}</div>
                  </div>
                  <span className={`text-xs font-medium ${p.status === 'Solved' ? 'text-success' : 'text-muted-foreground'}`}>
                    {p.status}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProblemDetailPage() {
  const { slug } = useParams();
  const problem = PROBLEMS.find((p) => p.slug === slug) || PROBLEMS[0];
  const [tab, setTab] = useState('Description');
  const tabs = ['Description', 'Examples', 'Visualize', 'Starter Code', 'Editorial', 'Solutions', 'Hints', 'Discuss'];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/problems" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to problems
          </Link>
          <div className="flex items-center gap-2.5 mt-1">
            <h1 className="font-display text-2xl font-semibold">{problem.title}</h1>
            {problem.verified && (
              <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">Verified</span>
            )}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {problem.difficulty} · {problem.topic} · +{problem.xp} XP
          </div>
        </div>
        <Link
          to={`/problems/${problem.slug}/solve`}
          className="px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 inline-flex items-center gap-2"
        >
          <Terminal className="w-4 h-4" /> Solve
        </Link>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-border pb-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium ${
              tab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        {tab === 'Description' && (
          <>
            <p className="text-sm leading-relaxed">{problem.description}</p>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Constraints</h3>
              <ul className="list-disc list-inside text-xs font-mono text-muted-foreground space-y-1">
                {problem.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </>
        )}
        {tab === 'Examples' && (
          <div className="space-y-3">
            {problem.examples.map((ex, i) => (
              <div key={i} className="p-4 rounded-md bg-secondary/30 font-mono text-xs space-y-1">
                <div><strong>Input:</strong> {ex.input}</div>
                <div><strong>Output:</strong> {ex.output}</div>
                <div className="text-muted-foreground font-sans">{ex.explanation}</div>
              </div>
            ))}
          </div>
        )}
        {tab === 'Starter Code' && (
          <pre className="p-4 rounded-md bg-background border border-border font-mono text-xs overflow-x-auto">
            {problem.starterCode.Python}
          </pre>
        )}
        {!['Description', 'Examples', 'Starter Code'].includes(tab) && (
          <div className="text-sm text-muted-foreground">
            {tab} content for <strong>{problem.title}</strong> — open the Solver IDE for interactive step-by-step visualization and test runs.
          </div>
        )}
      </div>
    </div>
  );
}

export function ProblemSolvePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { notify, addXp } = useApp();
  const problem = PROBLEMS.find((p) => p.slug === slug) || PROBLEMS[0];

  const [lang, setLang] = useState('Python');
  const [code, setCode] = useState(problem.starterCode.Python);
  const [leftTab, setLeftTab] = useState<'Description' | 'Submissions' | 'Editorial'>('Description');
  const [drawerTab, setDrawerTab] = useState<'Sample Tests' | 'Custom Input' | 'Output'>('Sample Tests');
  const [output, setOutput] = useState('Click Run to execute sample test cases.');
  const [vizStep, setVizStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const handleRun = () => {
    setDrawerTab('Output');
    setOutput('Case 1: Passed (0.04 ms)\nCase 2: Passed (0.03 ms)\nAll sample tests passed.');
    notify('Sample tests passed', '2 / 2 sample cases passed.');
  };

  const handleSubmit = () => {
    addXp(problem.xp);
    notify('Accepted!', `9 / 9 tests passed · +${problem.xp} XP`);
    navigate(`/problems/${problem.slug}/submissions/sub-9021`);
  };

  return (
    <div className="space-y-3">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-2.5">
        <div className="flex items-center gap-3">
          <Link to={`/problems/${problem.slug}`} className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
          <span className="font-semibold text-sm">{problem.title}</span>
          <span className="px-2 py-0.5 rounded bg-secondary text-xs">{problem.difficulty}</span>
          <span className="px-2 py-0.5 rounded bg-success/15 text-success text-xs">{problem.status}</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-mono"><Clock className="w-3.5 h-3.5" /> 00:00</span>
          <span className="hidden sm:inline">Editor-only paste</span>
          <Link to={`/problems/${problem.slug}/submissions/sub-9021`} className="hover:text-foreground">History</Link>
        </div>
      </div>

      {/* 2-Pane Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Pane */}
        <div className="lg:col-span-5 rounded-lg border border-border bg-card p-4 space-y-4">
          <div className="flex gap-2 border-b border-border pb-2">
            {(['Description', 'Submissions', 'Editorial'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setLeftTab(t)}
                className={`px-3 py-1 rounded text-xs font-medium ${
                  leftTab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground'
                }`}
              >
                {t} {t === 'Submissions' ? '(2)' : ''}
              </button>
            ))}
          </div>

          {leftTab === 'Description' && (
            <div className="space-y-4 text-sm">
              <p className="leading-relaxed">{problem.description}</p>
              <div className="p-3 rounded-md border border-border bg-secondary/25 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>Sample Visualization (Step {vizStep + 1} / 4)</span>
                  <span className="font-mono text-primary">1x</span>
                </div>
                <div className="flex gap-2 justify-center py-2">
                  {[2, 7, 11, 15].map((num, idx) => (
                    <div
                      key={num}
                      className={`w-10 h-10 rounded-md border flex items-center justify-center font-mono text-xs ${
                        idx === vizStep ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border'
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button onClick={() => setVizStep(0)} className="p-1.5 rounded hover:bg-secondary"><SkipBack className="w-3.5 h-3.5" /></button>
                  <button onClick={() => setPlaying((p) => !p)} className="p-1.5 rounded bg-primary/15 text-primary">
                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button onClick={() => setVizStep((s) => (s + 1) % 4)} className="p-1.5 rounded hover:bg-secondary"><SkipForward className="w-3.5 h-3.5" /></button>
                  <button onClick={() => setVizStep(0)} className="p-1.5 rounded hover:bg-secondary"><RotateCcw className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          )}

          {leftTab === 'Submissions' && (
            <div className="space-y-2 text-xs">
              <Link to={`/problems/${problem.slug}/submissions/sub-9021`} className="block p-3 rounded border border-border hover:bg-secondary/40">
                <div className="flex justify-between font-medium">
                  <span className="text-success">Accepted (9/9)</span>
                  <span>120 ms · 4.7 MB</span>
                </div>
                <div className="text-muted-foreground mt-1">Python · 2 hours ago</div>
              </Link>
            </div>
          )}

          {leftTab === 'Editorial' && (
            <div className="text-xs text-muted-foreground space-y-2">
              <p>Use a hash map to store visited elements and their indices in O(n) time and O(n) space.</p>
            </div>
          )}
        </div>

        {/* Right IDE Pane */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <select
                value={lang}
                onChange={(e) => {
                  setLang(e.target.value);
                  setCode(problem.starterCode[e.target.value] || '');
                }}
                className="px-2.5 py-1 rounded border border-border bg-background text-xs font-medium"
              >
                {Object.keys(problem.starterCode).map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
              <button
                onClick={() => setCode(problem.starterCode[lang] || '')}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Reset to starter code
              </button>
            </div>

            <textarea
              rows={13}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full p-3 rounded-md border border-border bg-background font-mono text-xs leading-relaxed outline-none focus:ring-1 focus:ring-primary"
            />

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={handleRun}
                className="px-4 py-1.5 rounded-md border border-border bg-secondary hover:bg-secondary/80 text-xs font-medium"
              >
                Run
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
              >
                Submit
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-3 space-y-2">
            <div className="flex gap-2 border-b border-border pb-2 text-xs">
              {(['Sample Tests', 'Custom Input', 'Output'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setDrawerTab(t)}
                  className={`px-2.5 py-1 rounded font-medium ${drawerTab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap p-2">
              {drawerTab === 'Sample Tests'
                ? `Case 1: ${problem.examples[0]?.input} -> ${problem.examples[0]?.output}`
                : drawerTab === 'Custom Input'
                ? 'nums = [2, 7, 11, 15], target = 9'
                : output}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SubmissionDetailPage() {
  const { slug } = useParams();
  const problem = PROBLEMS.find((p) => p.slug === slug) || PROBLEMS[0];
  const [compareMode, setCompareMode] = useState<'side' | 'inline'>('side');

  return (
    <div className="space-y-6">
      <Link to={`/problems/${problem.slug}`} className="text-xs text-primary hover:underline inline-flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to problem
      </Link>

      <div className="rounded-lg border border-success/30 bg-success/10 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-7 h-7 text-success" />
          <div>
            <h1 className="font-display text-xl font-semibold text-success">Accepted</h1>
            <div className="text-xs text-muted-foreground">9 / 9 tests passed · 120 ms · 4.7 MB</div>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-card border border-border text-xs font-medium">
          Runtime Beats 51.88%
        </span>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-sm">Compare with the reference solution</h2>
          <div className="flex gap-1.5 text-xs">
            <button
              onClick={() => setCompareMode('side')}
              className={`px-2.5 py-1 rounded ${compareMode === 'side' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
            >
              Side-by-side
            </button>
            <button
              onClick={() => setCompareMode('inline')}
              className={`px-2.5 py-1 rounded ${compareMode === 'inline' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
            >
              Inline view
            </button>
          </div>
        </div>
        <div className={compareMode === 'side' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}>
          <pre className="p-3 rounded bg-background border border-border font-mono text-xs overflow-x-auto">
            {problem.starterCode.Python}
          </pre>
          <pre className="p-3 rounded bg-background border border-border font-mono text-xs overflow-x-auto">
            {problem.referenceCode}
          </pre>
        </div>
      </div>
    </div>
  );
}
