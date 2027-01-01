import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  FolderGit2,
  Plus,
  Printer,
  RefreshCw,
  X,
} from 'lucide-react';
import { COLLABORATORY_PROJECTS, COMPANY_PACKS, PRS_ACTIVITIES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function MyPrsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">My PRS</h1>
          <p className="text-sm text-muted-foreground mt-1">Placement Readiness System · Batch 2028 (13-activity funnel)</p>
        </div>
        <Link to="/placement/me/irs" className="px-3.5 py-2 rounded-md border border-border bg-card text-xs font-medium hover:bg-secondary">
          Industry Readiness (IRS)
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Your PRS Score</div>
          <div className="text-3xl font-display font-bold mt-1">19.3 / 100</div>
          <div className="text-xs text-warning mt-1">Insufficient Evidence · 4 of 13 activities (30% coverage)</div>
        </div>
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Activities Completed</div>
          <div className="text-3xl font-display font-bold mt-1">4 / 13</div>
          <div className="text-xs text-muted-foreground mt-1">Batch 2028 semester-gated progression</div>
        </div>
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Placement Probability</div>
          <div className="text-xl font-semibold mt-1 text-warning">LOW Confidence</div>
          <div className="text-xs text-muted-foreground mt-1">Projected final PRS: 51.6</div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-3">
        <h2 className="font-semibold text-sm">Activity breakdown (13 activities)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PRS_ACTIVITIES.map((a) => (
            <Link
              key={a.id}
              to={a.link}
              className="p-4 rounded-md border border-border bg-secondary/20 hover:border-primary/40 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-sm font-medium">{a.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{a.semester} · Weight {a.weight} · {a.status}</div>
              </div>
              <span className="text-xs font-mono text-primary shrink-0">{a.score}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CompetencyGraphPage() {
  const { notify } = useApp();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Competency graph</h1>
          <p className="text-sm text-muted-foreground mt-1">Verified mastery signals across technical & engineering domains.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/placement/me/irs" className="px-3 py-1.5 rounded-md border border-border bg-card text-xs font-medium">
            Industry Readiness
          </Link>
          <button
            onClick={() => notify('Refreshed', 'Competency graph synced with latest submissions.')}
            className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Average Mastery', value: '85.4%' },
          { label: 'Mapped Competencies', value: '22' },
          { label: 'Verified Evidence', value: '682' },
          { label: 'Industry Ready', value: '13' },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-xl font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-3">
        <h2 className="font-semibold text-sm">Recent Evidence Signals</h2>
        {[
          { title: 'Algorithmic Complexity & Hashing', source: 'Coding Submission', date: 'Jan 01, 2027', band: 'Industry Ready', pct: '92%' },
          { title: 'CIE-1 Competitive Coding Assessment', source: 'Proctored Quiz', date: 'Dec 24, 2026', band: 'Proficient', pct: '88%' },
          { title: 'BFI-2 Leadership & Collaboration', source: 'Psychometric', date: 'Dec 10, 2026', band: 'Advanced', pct: '82%' },
        ].map((e) => (
          <div key={e.title} className="p-3.5 rounded border border-border bg-secondary/20 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium">{e.title}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{e.source} · {e.date}</div>
            </div>
            <div className="text-right">
              <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">Verified</span>
              <div className="text-xs text-muted-foreground mt-1">{e.band} · {e.pct}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CareerStudioPage() {
  const [tab, setTab] = useState<'Today' | 'Career Plan' | 'Progress Reviews'>('Today');
  const { notify } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Career Studio</h1>
        <p className="text-sm text-muted-foreground mt-1">Plan your target companies, semester milestones, and placement blueprint.</p>
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        {(['Today', 'Career Plan', 'Progress Reviews'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium ${tab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { stage: 'Sem 4 Career Plan', weight: '15% of PRS', status: 'In Progress', desc: 'Set target roles, dream companies, and skill roadmap.' },
          { stage: 'Sem 5 Progress Review 1', weight: '2% of PRS', status: 'Upcoming', desc: 'Mid-cycle checkpoint with mentor feedback.' },
          { stage: 'Sem 6 Progress Review 2', weight: '2% of PRS', status: 'Locked', desc: 'Pre-placement readiness sign-off.' },
        ].map((s) => (
          <div key={s.stage} className="p-5 rounded-lg border border-border bg-card flex flex-col justify-between">
            <div>
              <div className="text-xs text-primary font-medium">{s.weight}</div>
              <div className="font-semibold text-base mt-1">{s.stage}</div>
              <p className="text-xs text-muted-foreground mt-2">{s.desc}</p>
            </div>
            <button
              onClick={() => notify('Career Plan', `Opened ${s.stage} editor.`)}
              className="mt-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
            >
              {s.status === 'In Progress' ? 'Start my plan' : s.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PsychometricProfilePage() {
  const [lang, setLang] = useState<'en' | 'kn' | 'hi'>('en');
  const [bigTab, setBigTab] = useState<'Big Five' | 'Composites'>('Big Five');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-semibold">My Psychometric Profile</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">Valid</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Developmental assessment — BFI-2 personality, work-readiness, and engineering role-fit.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang('en')} className={`px-2.5 py-1 rounded text-xs border ${lang === 'en' ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>EN</button>
          <button onClick={() => setLang('kn')} className={`px-2.5 py-1 rounded text-xs border ${lang === 'kn' ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>ಕನ್ನಡ</button>
          <button onClick={() => setLang('hi')} className={`px-2.5 py-1 rounded text-xs border ${lang === 'hi' ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>हिन्दी</button>
          <button onClick={() => window.print()} className="px-3 py-1.5 rounded-md border border-border bg-card text-xs font-medium inline-flex items-center gap-1.5">
            <Printer className="w-3.5 h-3.5" /> Print / Save as PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Overall readiness</div>
          <div className="text-3xl font-display font-bold mt-1 text-success">79 · Strong</div>
          <div className="text-xs text-muted-foreground mt-1">Leadership readiness: 82 / 100</div>
        </div>
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Top 3 engineering role-fits</div>
          <ul className="text-sm font-medium mt-2 space-y-1">
            <li>1. Full-Stack / Product Engineer</li>
            <li>2. Backend & Distributed Systems</li>
            <li>3. Applied AI / ML Engineer</li>
          </ul>
        </div>
        <div className="p-5 rounded-lg border border-border bg-card">
          <div className="text-xs text-muted-foreground">Top 3 strengths</div>
          <ul className="text-sm font-medium mt-2 space-y-1">
            <li>• Analytical Curiosity</li>
            <li>• Conscientious Execution</li>
            <li>• Collaborative Ownership</li>
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-sm">Personality & work-readiness</h2>
          <div className="flex gap-2">
            {(['Big Five', 'Composites'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setBigTab(t)}
                className={`px-3 py-1 rounded text-xs font-medium ${bigTab === t ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            { name: 'Openness', score: 86 },
            { name: 'Conscientiousness', score: 82 },
            { name: 'Extraversion', score: 71 },
            { name: 'Agreeableness', score: 78 },
            { name: 'Emotional Stability', score: 76 },
          ].map((b) => (
            <div key={b.name} className="p-3 rounded bg-secondary/25">
              <div className="text-xs text-muted-foreground">{b.name}</div>
              <div className="text-lg font-semibold mt-1">{b.score}/100</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AptitudeProfilePage() {
  return (
    <div className="space-y-6">
      <Link to="/my-prs" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to My PRS
      </Link>
      <h1 className="font-display text-2xl font-semibold">My Aptitude Profile</h1>

      <div className="rounded-lg border border-border bg-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-muted-foreground">Latest attempt · Pre Assessment</div>
          <div className="text-2xl font-display font-bold mt-1">54.3 / 100 · <span className="text-warning">Developing</span></div>
        </div>
        <span className="text-xs text-muted-foreground">Duration: 41m · Session integrity: 98%</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { name: 'Quantitative Aptitude', score: '58%' },
          { name: 'Verbal Ability', score: '64%' },
          { name: 'Analytical Reasoning', score: '52%' },
          { name: 'English Comprehension', score: '68%' },
          { name: 'Data Interpretation', score: '44%' },
          { name: 'Technical Aptitude', score: '61%' },
        ].map((s) => (
          <div key={s.name} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{s.name}</div>
            <div className="text-xl font-semibold mt-1">{s.score}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-2">
        <h2 className="font-semibold text-sm">Company-pattern readiness</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {['TCS NQT: 62%', 'Infosys IRT: 58%', 'eLitmus pH: 49%', 'Mercer Mettl: 60%', 'AMCAT: 64%'].map((c) => (
            <span key={c} className="px-3 py-1.5 rounded-md bg-secondary/40 border border-border">{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MyProjectsPage() {
  const { projects, addProject } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Full Stack Web',
    batchYear: '2028',
    technologies: '',
    repoUrl: '',
    demoUrl: '',
    docsUrl: '',
    semester: 'Semester 4',
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addProject(form);
    setModalOpen(false);
    setForm({ ...form, title: '', description: '', technologies: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">My Projects</h1>
          <p className="text-sm text-muted-foreground mt-1">Showcase verified engineering builds for your PRS portfolio.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="p-5 rounded-lg border border-border bg-card space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs px-2 py-0.5 rounded bg-primary/15 text-primary">{p.category}</span>
              <span className="text-xs text-muted-foreground">{p.semester}</span>
            </div>
            <div className="font-semibold text-base">{p.title}</div>
            <p className="text-xs text-muted-foreground">{p.description}</p>
            <div className="text-xs font-mono text-muted-foreground pt-1">{p.technologies}</div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="w-full max-w-lg rounded-lg border border-border bg-popover p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Add New Project</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Project Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm" />
            <textarea placeholder="Description" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Category *" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-md border border-border bg-background text-sm" />
              <input placeholder="Batch Year *" value={form.batchYear} onChange={(e) => setForm({ ...form, batchYear: e.target.value })} className="px-3 py-2 rounded-md border border-border bg-background text-sm" />
            </div>
            <input placeholder="Technologies (e.g. React, Python)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-md border border-border text-xs">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium">Create Project</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function CompanyPrepPage() {
  const { bookmarkedPacks, toggleBookmarkPack } = useApp();
  const [tab, setTab] = useState<'Recommended' | 'All Packs' | 'Bookmarked'>('Recommended');
  const [q, setQ] = useState('');

  const list = COMPANY_PACKS.filter((p) => {
    if (tab === 'Recommended' && !p.recommended) return false;
    if (tab === 'Bookmarked' && !bookmarkedPacks.includes(p.id)) return false;
    return p.company.toLowerCase().includes(q.toLowerCase()) || p.title.toLowerCase().includes(q.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Company Interview Prep</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Curated campus & industry question banks · <Link to="/career-studio" className="text-primary hover:underline">Set targets in Career Studio</Link>
          </p>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search company / title / tag…"
          className="px-3 py-1.5 rounded-md border border-border bg-background text-xs w-64"
        />
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        {(['Recommended', 'All Packs', 'Bookmarked'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium ${tab === t ? 'bg-primary/15 text-primary' : 'text-muted-foreground'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map((p) => (
          <div key={p.id} className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-sm text-primary">{p.company}</span>
                <button onClick={() => toggleBookmarkPack(p.id)}>
                  <Bookmark className={`w-4 h-4 ${bookmarkedPacks.includes(p.id) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                </button>
              </div>
              <div className="font-medium text-base">{p.title}</div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {p.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded bg-secondary text-[11px]">{t}</span>
                ))}
              </div>
            </div>
            <Link to={`/placement/company-prep/${p.id}`} className="mt-5 block text-center py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium">
              Open Pack ({p.questionCount} Qs)
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompanyPackDetailPage() {
  const { packId } = useParams();
  const pack = COMPANY_PACKS.find((p) => p.id === packId) || COMPANY_PACKS[0];
  const { completedPrepQuestions, togglePrepQuestion } = useApp();
  const [revealAll, setRevealAll] = useState(false);

  return (
    <div className="space-y-6">
      <Link to="/placement/company-prep" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Company Prep
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-primary">{pack.company}</span>
          <h1 className="font-display text-2xl font-semibold mt-0.5">{pack.title}</h1>
        </div>
        <button onClick={() => setRevealAll((v) => !v)} className="px-3.5 py-1.5 rounded-md border border-border bg-card text-xs font-medium">
          {revealAll ? 'Hide answers' : 'Reveal all'}
        </button>
      </div>

      <div className="space-y-3">
        {pack.questions.map((q) => {
          const done = completedPrepQuestions.includes(q.id);
          return (
            <div key={q.id} className="rounded-lg border border-border bg-card p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">{q.category} · {q.difficulty} · {q.source}</span>
                <button
                  onClick={() => togglePrepQuestion(q.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium ${done ? 'bg-success/15 text-success' : 'bg-secondary'}`}
                >
                  {done ? 'Done' : 'Mark Done'}
                </button>
              </div>
              <div className="font-medium text-sm">{q.title}</div>
              {revealAll && (
                <div className="p-3 rounded bg-secondary/30 text-xs text-muted-foreground mt-2">
                  {q.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CollaboratoryPage() {
  const [q, setQ] = useState('');
  const list = COLLABORATORY_PROJECTS.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Project Collaboratory</h1>
          <p className="text-sm text-muted-foreground mt-1">Apply to faculty-led multidisciplinary research and engineering projects.</p>
        </div>
        <Link to="/placement/collaboratory/me" className="px-3.5 py-2 rounded-md border border-border bg-card text-xs font-medium">
          My Applications
        </Link>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search projects…"
        className="w-full max-w-sm px-3 py-1.5 rounded-md border border-border bg-background text-sm"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((p) => (
          <Link key={p.slug} to={`/placement/collaboratory/${p.slug}`} className="p-5 rounded-lg border border-border bg-card hover:border-primary/40 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="px-2 py-0.5 rounded bg-primary/15 text-primary font-medium">{p.type}</span>
              <span className="text-muted-foreground">{p.mode} · {p.stipend}</span>
            </div>
            <div className="font-semibold text-base">{p.title}</div>
            <p className="text-xs text-muted-foreground">{p.summary}</p>
            <div className="text-xs text-muted-foreground">Faculty: {p.faculty} · Deadline {p.deadline}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CollaboratoryDetailPage() {
  const { slug } = useParams();
  const { notify } = useApp();
  const proj = COLLABORATORY_PROJECTS.find((p) => p.slug === slug) || COLLABORATORY_PROJECTS[0];

  return (
    <div className="space-y-6">
      <Link to="/placement/collaboratory" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to marketplace
      </Link>
      <div className="rounded-lg border border-border bg-card p-6 space-y-3">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-0.5 rounded bg-primary/15 text-primary">{proj.type}</span>
          <span className="px-2 py-0.5 rounded bg-secondary">{proj.mode}</span>
          <span className="px-2 py-0.5 rounded bg-secondary">{proj.duration}</span>
          <span className="px-2 py-0.5 rounded bg-secondary">{proj.stipend}</span>
        </div>
        <h1 className="font-display text-2xl font-semibold">{proj.title}</h1>
        <p className="text-sm text-muted-foreground">{proj.summary}</p>
      </div>

      <div className="space-y-3">
        <h2 className="font-semibold text-sm">Open roles</h2>
        {proj.roles.map((r) => (
          <div key={r.id} className="p-5 rounded-lg border border-border bg-card flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-medium text-sm">{r.title} ({r.seats} seats)</div>
              <div className="text-xs text-muted-foreground mt-1">{r.tasks}</div>
              <div className="flex gap-1.5 mt-2">
                {r.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-secondary text-[11px]">{s}</span>
                ))}
              </div>
            </div>
            <button
              onClick={() => notify('Application submitted', `Applied for ${r.title} in ${proj.title}.`)}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CollaboratoryApplicationsPage() {
  return (
    <div className="space-y-6">
      <Link to="/placement/collaboratory" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Project Collaboratory
      </Link>
      <h1 className="font-display text-2xl font-semibold">My Applications</h1>
      <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        No active applications yet. Explore open faculty projects in the Collaboratory marketplace.
      </div>
    </div>
  );
}
