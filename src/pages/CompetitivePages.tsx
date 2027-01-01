import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Clock,
  Lock,
  MessageSquare,
  Plus,
  Shield,
  ShieldAlert,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { CONTESTS, LEADERBOARD_STUDENTS } from '../data/mockData';
import { EXAM_CODING_PROBLEMS } from '../data/contestExamData';
import { SebLaunchModal } from './ContestExamPage';
import { useApp } from '../context/AppContext';

export function ContestsPage() {
  const [tab, setTab] = useState<'All' | 'Live now' | 'Upcoming' | 'Ended'>('All');
  const filtered = CONTESTS.filter((c) => tab === 'All' || c.status === tab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Contests</h1>
        <p className="text-sm text-muted-foreground mt-1">Compete in proctored SEB examinations and ICPC coding contests.</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {(['All', 'Live now', 'Upcoming', 'Ended'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium ${
              tab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <div key={c.id} className="rounded-[14px] border border-border bg-card p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display font-semibold text-lg leading-snug">{c.title}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary border border-border text-xs font-medium shrink-0">
                  {c.status}
                </span>
              </div>

              <div className="text-xs text-muted-foreground">
                Competitive · {c.type} · {c.course}
              </div>

              <div className="text-xs text-muted-foreground leading-relaxed">
                {c.subtitle}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> {c.participants}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" /> {c.problemsCount} problems
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {c.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/40 text-xs font-medium">
                  <Lock className="w-3 h-3" /> {c.access}
                </span>
                {c.proctored && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-warning/40 bg-warning/15 text-warning text-xs font-medium">
                    <Shield className="w-3 h-3" /> Proctored
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{c.startTime}</span>
              </div>
            </div>

            <Link
              to={`/contests/${c.id}`}
              className="block text-center py-2.5 rounded-lg border border-border bg-background/40 hover:bg-secondary text-sm font-semibold transition-colors"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContestDetailPage() {
  const { id } = useParams();
  const { integrity } = useApp();
  const contest = CONTESTS.find((c) => c.id === id) || CONTESTS[0];
  const [tab, setTab] = useState<'Overview' | 'Problems' | 'Announcements'>('Overview');
  const [showActivity, setShowActivity] = useState(true);
  const [sebModalOpen, setSebModalOpen] = useState(false);

  const totalFlags = 0;
  const computedIntegrity = 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/contests" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to contests
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 mt-1">
            <h1 className="font-display text-2xl font-semibold">{contest.title}</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-xs font-medium">{contest.status}</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            COMPETITIVE · {contest.type} scoring · {contest.course}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/contests/${contest.id}/exam?start=quiz`}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90"
          >
            Start Quiz (20 MCQs)
          </Link>
          <button
            onClick={() => setSebModalOpen(true)}
            className="px-4 py-2 rounded-md border border-primary/40 bg-primary/10 text-primary text-xs font-medium inline-flex items-center gap-1.5 hover:bg-primary/20"
          >
            <Lock className="w-3.5 h-3.5" /> Open in Safe Exam Browser
          </button>
          <Link to="/leaderboard" className="px-4 py-2 rounded-md border border-border bg-card text-xs font-medium">
            Leaderboard
          </Link>
        </div>
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        {(['Overview', 'Problems', 'Announcements'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium ${tab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground'}`}
          >
            {t} {t === 'Problems' ? '(6)' : t === 'Announcements' ? '(0)' : ''}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-lg border border-border bg-card p-5 space-y-4">
              <h2 className="font-semibold text-sm">Rules &amp; Settings</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div><span className="text-muted-foreground block">Duration</span><strong>{contest.duration}</strong></div>
                <div><span className="text-muted-foreground block">Scoring</span><strong>{contest.type}</strong></div>
                <div><span className="text-muted-foreground block">Max Submissions</span><strong>5 / problem</strong></div>
                <div><span className="text-muted-foreground block">Capacity</span><strong>{contest.participants} (unlimited)</strong></div>
              </div>

              <div className="p-4 rounded-lg border border-warning/40 bg-warning/10 space-y-2.5">
                <div className="text-xs font-semibold text-warning flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Proctored Contest (BASIC · SEB Supported)
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {['No Copy/Paste', 'No Tab Switch', 'Fullscreen Required'].map((chip) => (
                    <span key={chip} className="px-2.5 py-0.5 rounded-full bg-background/70 border border-warning/30 text-foreground">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-muted-foreground">
                Allowed languages: <strong className="text-foreground">PYTHON, JAVA, C, CPP</strong>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-sm">Your Status</h2>
                <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">Registered</span>
              </div>
              <div className="text-sm">
                Rank <strong>#{contest.myRank ?? '—'}</strong> · Score: <strong>{contest.myScore ?? '—'}</strong>
              </div>
              <p className="text-xs text-muted-foreground">
                Section A: 20 MCQs (one per screen) → Section B: 6 Coding Problems. Launch via Safe Exam Browser above.
              </p>
            </div>
          </div>

          {/* Right Column: My proctoring integrity + Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-lg border border-border bg-card p-5 space-y-4">
              <div>
                <h2 className="font-semibold text-sm">My proctoring integrity</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  What our proctoring recorded about your session. Visible only to you and the organisers.
                </p>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-display font-bold">{computedIntegrity}%</span>
                <span className="text-xs text-muted-foreground">
                  {totalFlags === 0 ? 'No integrity flags recorded. Clean session.' : `${totalFlags} integrity event(s) logged`}
                </span>
              </div>

              {/* 2x2 Metric Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg border border-border bg-secondary/20">
                  <div className="text-xl font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Tab switches</div>
                </div>
                <div className="p-3 rounded-lg border border-border bg-secondary/20">
                  <div className="text-xl font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Window blurs</div>
                </div>
                <div className="p-3 rounded-lg border border-border bg-secondary/20">
                  <div className="text-xl font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Paste attempts</div>
                </div>
                <div className="p-3 rounded-lg border border-border bg-secondary/20">
                  <div className="text-xl font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Fullscreen exits</div>
                </div>
              </div>

              <button
                onClick={() => setShowActivity((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-medium text-primary pt-1"
              >
                <span>{showActivity ? 'Hide detailed activity' : 'Show detailed activity'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showActivity ? '' : '-rotate-90'}`} />
              </button>

              {showActivity && (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {integrity.events.map((ev, i) => (
                    <div key={i} className="p-2.5 rounded-md border border-border bg-background/60 flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium truncate">{ev.label}</span>
                      <span className="font-mono text-muted-foreground shrink-0">{ev.time} · {ev.detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-lg border border-border bg-card p-5 space-y-2 text-xs">
              <h2 className="font-semibold text-sm mb-2">Details (All times in IST)</h2>
              <div className="flex justify-between"><span className="text-muted-foreground">Starts</span><span>{contest.startTime}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{contest.duration}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Problems</span><span>6 Coding + 20 MCQs</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Access</span><span>{contest.access}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Organizer</span><span>{contest.organizer}</span></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'Problems' && (
        <div className="rounded-lg border border-border bg-card p-5 space-y-2">
          {EXAM_CODING_PROBLEMS.map((p, idx) => (
            <Link
              key={p.slug}
              to={`/problems/${p.slug}/solve`}
              className="p-3.5 rounded border border-border hover:border-primary/40 flex items-center justify-between text-sm"
            >
              <span className="font-medium">
                {idx + 1}. {p.title}
              </span>
              <span className="text-xs text-muted-foreground">{p.difficulty} · {p.points} pts</span>
            </Link>
          ))}
        </div>
      )}

      {tab === 'Announcements' && (
        <div className="rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
          No announcements posted for this contest.
        </div>
      )}

      {sebModalOpen && (
        <SebLaunchModal
          contestId={contest.id}
          contestTitle={contest.title}
          onClose={() => setSebModalOpen(false)}
        />
      )}
    </div>
  );
}

export function MySubmissionsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold">My submissions</h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total submissions', value: 42 },
          { label: 'Accepted', value: 31 },
          { label: 'Practice', value: 34 },
          { label: 'Contest', value: 8 },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-xl font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-border text-xs text-muted-foreground bg-secondary/20">
            <tr>
              <th className="p-3">Problem</th>
              <th className="p-3">Source</th>
              <th className="p-3">Verdict</th>
              <th className="p-3">Score</th>
              <th className="p-3">Language</th>
              <th className="p-3">Time</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { problem: 'Two Sum with Index Pairs', slug: 'two-sum-variants', source: 'Practice', verdict: 'Accepted', score: '100 / 100', lang: 'Python', time: '120 ms' },
              { problem: 'LRU Cache with O(1) Operations', slug: 'lru-cache-design', source: 'Practice', verdict: 'Wrong Answer', score: '60 / 100', lang: 'Python', time: '84 ms' },
            ].map((s) => (
              <tr key={s.problem}>
                <td className="p-3 font-medium">{s.problem}</td>
                <td className="p-3 text-muted-foreground">{s.source}</td>
                <td className={`p-3 font-medium ${s.verdict === 'Accepted' ? 'text-success' : 'text-destructive'}`}>{s.verdict}</td>
                <td className="p-3 font-mono">{s.score}</td>
                <td className="p-3">{s.lang}</td>
                <td className="p-3 font-mono">{s.time}</td>
                <td className="p-3"><Link to={`/problems/${s.slug}/submissions/sub-9021`} className="text-primary text-xs hover:underline">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function LeaderboardPage() {
  const [scope, setScope] = useState('Global');
  const [query, setQuery] = useState('');

  const rows = LEADERBOARD_STUDENTS.filter(
    (s) => (scope === 'Global' || s.branch === scope || s.batch === scope || s.section === scope) &&
      s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold">Leaderboard</h1>

      {/* CCI Card */}
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-muted-foreground">BMSCE LMS Contribution Index (CCI)</div>
            <div className="text-2xl font-display font-bold mt-1">91 / 1,000 CCI</div>
            <div className="text-xs text-muted-foreground mt-0.5">Global rank #1024 / 9,494 (Top 12%) · Integrity multiplier ×0.55</div>
          </div>
          <span className="px-3 py-1 rounded-full bg-secondary border border-border text-xs font-semibold">
            Silver Verified
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 pt-2">
          {[
            { label: 'Competitive', val: 78 },
            { label: 'Academic Mastery', val: 88 },
            { label: 'Industry Readiness', val: 62 },
            { label: 'Consistency', val: 45 },
            { label: 'Community', val: 34 },
            { label: 'Achievements', val: 52 },
          ].map((p) => (
            <div key={p.label} className="p-3 rounded bg-secondary/25">
              <div className="text-[11px] text-muted-foreground truncate">{p.label}</div>
              <div className="text-sm font-semibold mt-1">{p.val}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {['Global', 'CSE', 'Batch 2028', 'CSE-2028-500>', 'CSE-2028-J'].map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${scope === s ? 'bg-primary text-primary-foreground' : 'bg-card border border-border'}`}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search students…"
          className="px-3 py-1.5 rounded-md border border-border bg-background text-xs"
        />
      </div>

      <div className="rounded-lg border border-border bg-card divide-y divide-border">
        {rows.map((s) => (
          <div key={s.rank} className={`p-4 flex items-center justify-between ${s.isMe ? 'bg-primary/10' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="w-10 font-mono text-xs text-muted-foreground">#{s.rank}</span>
              <span className="w-8 h-8 rounded-full bg-primary/15 text-primary text-xs font-semibold flex items-center justify-center">
                {s.initials}
              </span>
              <div>
                <div className="text-sm font-medium">{s.name} {s.isMe && <span className="text-xs text-primary">(You)</span>}</div>
                <div className="text-xs text-muted-foreground">{s.branch} · {s.section} · {s.tier}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold font-mono">{s.xp.toLocaleString()} XP</div>
              <div className="text-xs text-muted-foreground">CCI {s.cci}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillAnalyticsPage() {
  const { notify } = useApp();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Skill Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Glicko-2 competitive rating, topic proficiency, and FAANG readiness.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/analytics/coding" className="px-3 py-1.5 rounded-md border border-border bg-card text-xs font-medium">Coding Analytics</Link>
          <Link to="/my-prs" className="px-3 py-1.5 rounded-md border border-border bg-card text-xs font-medium">My PRS</Link>
          <button onClick={() => notify('Report generated', 'Skill analytics report exported.')} className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium">
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Topics Rated', value: '18' },
          { label: 'Avg Skill Rating', value: '1642' },
          { label: 'Acceptance Rate', value: '73.8%' },
          { label: 'Coding Readiness', value: '93/100 FAANG Ready' },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-lg font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-border bg-card p-5 space-y-3">
          <h2 className="font-semibold text-sm">Top Strengths</h2>
          {['Arrays & Hashing (94%)', 'Two Pointers & Sliding Window (91%)', 'Binary Search (88%)', 'Trees & Traversals (84%)', 'Prefix Sums (82%)'].map((t) => (
            <div key={t} className="text-xs flex justify-between py-1 border-b border-border/50 last:border-0">
              <span>{t}</span>
              <span className="text-success font-medium">Strong</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-card p-5 space-y-3">
          <h2 className="font-semibold text-sm">Areas to Improve</h2>
          {['Dynamic Programming on Trees (54%)', 'Segment Trees & BIT (58%)', 'Network Flow (61%)'].map((t) => (
            <div key={t} className="text-xs flex justify-between py-1 border-b border-border/50 last:border-0">
              <span>{t}</span>
              <span className="text-warning font-medium">Developing</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CodingAnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold">Analytics / Coding Analytics</h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Problems solved', value: '64' },
          { label: 'Acceptance rate', value: '73.8%' },
          { label: 'Current streak', value: '1 day' },
          { label: 'Contests', value: '4' },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-xl font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-card p-5 space-y-3">
        <h2 className="font-semibold text-sm">Solved by difficulty</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded bg-secondary/30">Beginner: <strong>28</strong></div>
          <div className="p-3 rounded bg-secondary/30">Intermediate: <strong>24</strong></div>
          <div className="p-3 rounded bg-secondary/30">Advanced: <strong>10</strong></div>
          <div className="p-3 rounded bg-secondary/30">Expert: <strong>2</strong></div>
        </div>
      </div>
    </div>
  );
}

export function InterviewsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Full Mock');
  const { notify } = useApp();

  const types = [
    { name: 'Full Mock', dur: '45–90m' },
    { name: 'DSA Coding', dur: '30–45m' },
    { name: 'System Design', dur: '30–45m' },
    { name: 'CS Fundamentals', dur: '30m' },
    { name: 'Domain Technical', dur: '30–45m' },
    { name: 'Behavioral', dur: '20–30m' },
    { name: 'Company Specific', dur: '45–60m' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">AI Interviews</h1>
          <p className="text-sm text-muted-foreground mt-1">Practice realistic technical, system design, and behavioral interviews.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2 hover:opacity-90"
        >
          <Plus className="w-4 h-4" /> New Interview
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Completed', value: '0' },
          { label: 'Average Score', value: '—' },
          { label: 'Best Score', value: '—' },
          { label: 'Score Trend', value: '—' },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-xl font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-10 text-center space-y-3">
        <MessageSquare className="w-8 h-8 text-primary mx-auto" />
        <div className="font-semibold text-base">Start Your First Interview</div>
        <p className="text-xs text-muted-foreground max-w-md mx-auto">
          Choose from Full Mock, DSA Coding, System Design, or Company Specific AI interview loops.
        </p>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
        >
          New Interview
        </button>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-lg border border-border bg-popover p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Step 1: Interview Type</h2>
              <button onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {types.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setSelectedType(t.name)}
                  className={`p-3 rounded-md border text-left transition-colors ${
                    selectedType === t.name ? 'border-primary bg-primary/15' : 'border-border bg-card hover:bg-secondary/40'
                  }`}
                >
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.dur}</div>
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-md border border-border text-xs font-medium">Cancel</button>
              <button
                onClick={() => {
                  setModalOpen(false);
                  notify('Interview scheduled', `Initialized ${selectedType} AI interview session.`);
                }}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
