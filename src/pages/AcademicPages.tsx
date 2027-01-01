import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, ClipboardCheck, Clock, FileText, PlusCircle, Radio, Search, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/mockData';

export function CoursesPage() {
  const [tab, setTab] = useState<'my' | 'all'>('my');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Newest First');

  const list = useMemo(() => {
    return COURSES.filter((c) => (tab === 'my' ? c.isEnrolled : true)).filter(
      (c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [tab, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">My courses</h1>
          <p className="text-sm text-muted-foreground mt-1">Access your enrolled semester courses or browse the catalog.</p>
        </div>
        <Link
          to="/join"
          className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2 hover:opacity-90"
        >
          <PlusCircle className="w-4 h-4" /> Join course
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('my')}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium ${
              tab === 'my' ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            My courses
          </button>
          <button
            onClick={() => setTab('all')}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium ${
              tab === 'all' ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All courses
          </button>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full pl-9 pr-3 py-1.5 rounded-md border border-border bg-background text-sm"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-1.5 rounded-md border border-border bg-background text-sm"
          >
            <option>Newest First</option>
            <option>Progress High–Low</option>
            <option>Most Enrolled</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((c) => (
          <Link
            key={c.slug}
            to={`/courses/${c.slug}`}
            className="rounded-lg border border-border bg-card hover:border-primary/50 transition-all p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-medium">
                  {c.status}
                </span>
                <span className="text-xs font-mono text-muted-foreground">{c.xpTotal} XP</span>
              </div>
              <div className="text-xs text-muted-foreground mb-1">{c.category}</div>
              <h2 className="font-display font-semibold text-base leading-snug">{c.title}</h2>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{c.description}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-border/70 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{c.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${c.progress}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{c.instructor}</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {c.enrolledCount.toLocaleString()}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function JoinCoursePage() {
  const [code, setCode] = useState('');
  const { notify } = useApp();
  const navigate = useNavigate();

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().length < 6) {
      notify('Invalid code', 'Please enter a 6-character class code.', 'error');
      return;
    }
    notify('Course joined', `Enrolled via class code ${code.toUpperCase()}`);
    navigate('/courses');
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-xl font-semibold">Join course</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Enter the 6-character case-insensitive class code shared by your faculty.
          </p>
        </div>
        <form onSubmit={handleJoin} className="space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            maxLength={6}
            placeholder="e.g. CS204A"
            className="w-full px-3 py-2.5 rounded-md border border-border bg-background font-mono text-center text-lg tracking-widest uppercase"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export function AssignmentsPage() {
  const [search, setSearch] = useState('');
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Assignments</h1>
        <p className="text-sm text-muted-foreground mt-1">Track upcoming coursework, lab submissions, and AAT deliverables.</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full pl-9 pr-3 py-1.5 rounded-md border border-border bg-background text-sm"
          />
        </div>
        <select className="px-3 py-1.5 rounded-md border border-border bg-background text-sm">
          <option>Due soonest</option>
          <option>Newest</option>
        </select>
        <select className="px-3 py-1.5 rounded-md border border-border bg-background text-sm">
          <option>Type: All</option>
          <option>Lab</option>
          <option>AAT</option>
        </select>
        <select className="px-3 py-1.5 rounded-md border border-border bg-background text-sm">
          <option>Progress: All</option>
          <option>Pending</option>
          <option>Submitted</option>
        </select>
      </div>

      <div className="rounded-lg border border-border bg-card p-12 text-center space-y-2">
        <FileText className="w-8 h-8 text-muted-foreground mx-auto" />
        <div className="font-medium text-sm">No active assignments right now</div>
        <p className="text-xs text-muted-foreground">
          You are all caught up. Check individual course workspaces for AAT proposals and weekly checkpoints.
        </p>
      </div>
    </div>
  );
}

const QUIZZES_LIST = [
  { id: 'cie-1-cc', courseSlug: 'competitive-coding', course: 'Competitive Coding', title: 'CIE-1 Practice Assessment', questions: 15, duration: '45m', xp: 150, pass: '40%', closes: 'Jan 10, 2027 · 23:59 IST', status: 'Completed', attemptId: 'att-101' },
  { id: 'prs-pre-apt', courseSlug: 'placement-readiness-system-2024-2028-batch', course: 'Placement Readiness System', title: 'Pre-Aptitude Diagnostic Quiz', questions: 30, duration: '45m', xp: 150, pass: '50%', closes: 'Jan 15, 2027 · 23:59 IST', status: 'Completed', attemptId: 'att-102' },
  { id: 'di-drill', courseSlug: 'placement-readiness-system-2024-2028-batch', course: 'Placement Readiness System', title: 'Data Interpretation Drill', questions: 20, duration: '30m', xp: 120, pass: '60%', closes: 'Jan 18, 2027 · 23:59 IST', status: 'Available', attemptId: null },
  { id: 'evs-mod1', courseSlug: '23cv5hsevs', course: 'Environmental Studies', title: 'Module 1 Concept Check', questions: 10, duration: '20m', xp: 25, pass: '40%', closes: 'Jan 20, 2027 · 23:59 IST', status: 'Completed', attemptId: 'att-103' },
];

export function QuizzesPage() {
  const [search, setSearch] = useState('');
  const [showClosed, setShowClosed] = useState(false);

  const filtered = QUIZZES_LIST.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase()) || q.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Quizzes</h1>
        <p className="text-sm text-muted-foreground mt-1">Course quizzes, CIE assessments, and PRS diagnostic checks.</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2.5 items-center flex-1">
          <div className="relative min-w-[220px] flex-1 max-w-xs">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search quizzes..."
              className="w-full pl-9 pr-3 py-1.5 rounded-md border border-border bg-background text-sm"
            />
          </div>
          <select className="px-3 py-1.5 rounded-md border border-border bg-background text-sm">
            <option>Sort by: Closing soon</option>
            <option>XP High–Low</option>
          </select>
          <select className="px-3 py-1.5 rounded-md border border-border bg-background text-sm">
            <option>Course: All</option>
            <option>Competitive Coding</option>
            <option>Placement Readiness System</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={showClosed} onChange={(e) => setShowClosed(e.target.checked)} className="accent-primary" />
          Closed
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((q) => (
          <div key={q.id} className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs text-muted-foreground">{q.course}</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-medium">{q.xp} XP</span>
              </div>
              <h2 className="font-semibold text-base">{q.title}</h2>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><ClipboardCheck className="w-3.5 h-3.5" /> {q.questions} Qs</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {q.duration}</span>
                <span>Pass: {q.pass}</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">Closes: {q.closes}</div>
            </div>

            <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between">
              {q.attemptId ? (
                <>
                  <Link
                    to={`/courses/${q.courseSlug}/quiz/${q.id}/review/${q.attemptId}`}
                    className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Review answers
                  </Link>
                  <Link
                    to={`/courses/${q.courseSlug}/quiz/${q.id}/review/${q.attemptId}`}
                    className="px-3 py-1.5 rounded-md border border-border hover:bg-secondary text-xs font-medium"
                  >
                    Retry
                  </Link>
                </>
              ) : (
                <Link
                  to={`/courses/${q.courseSlug}/quiz/${q.id}/review/att-new`}
                  className="w-full text-center px-3 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
                >
                  Start quiz
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JoinSessionPage() {
  const [room, setRoom] = useState('');
  const { notify } = useApp();

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!room.trim()) return;
    notify('Session checked', `Room "${room.toUpperCase()}" is ready — waiting for instructor to start.`, 'info');
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
          <Radio className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-xl font-semibold">Join live session</h1>
          <p className="text-xs text-muted-foreground mt-1">Enter the live coding or classroom session room code.</p>
        </div>
        <form onSubmit={handleCheck} className="space-y-4">
          <input
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            placeholder="Room code (e.g. LIVE-CC04)"
            className="w-full px-3 py-2.5 rounded-md border border-border bg-background font-mono text-sm"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
          >
            Check session
          </button>
        </form>
      </div>
    </div>
  );
}
