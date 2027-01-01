import React, { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  FileText,
  Megaphone,
  MessageSquare,
  MoreHorizontal,
  PlayCircle,
  Trophy,
  Users,
} from 'lucide-react';
import { COURSES, PROBLEMS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function CourseWorkspacePage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { notify } = useApp();

  const course = COURSES.find((c) => c.slug === slug) || COURSES[1];
  const [moreOpen, setMoreOpen] = useState(false);
  const [openModule, setOpenModule] = useState<string>(course.modules[0]?.id || '');
  const [gradeFilter, setGradeFilter] = useState('All Grades');
  const [planTab, setPlanTab] = useState('Outcomes');
  const [discFilter, setDiscFilter] = useState('All');

  const path = location.pathname;
  const subRoute = path.replace(`/courses/${course.slug}`, '') || '';

  const isCC = course.slug === 'competitive-coding';

  const primaryTabs = [
    { label: 'Overview', to: `/courses/${course.slug}`, active: subRoute === '' },
    { label: 'Content', to: `/courses/${course.slug}/lessons`, active: subRoute === '/lessons' },
    { label: 'Assignments', to: `/courses/${course.slug}/assignments`, active: subRoute === '/assignments' },
    {
      label: isCC ? 'Competitive Coding' : 'Quizzes',
      to: `/courses/${course.slug}/${isCC ? 'competitive' : 'quiz'}`,
      active: subRoute === '/competitive' || subRoute === '/quiz',
    },
    { label: 'My Grades', to: `/courses/${course.slug}/grades`, active: subRoute === '/grades' },
  ];

  const moreLinks = [
    { label: 'Course Plan', to: `/courses/${course.slug}/course-plan` },
    { label: 'AAT Checkpoints', to: `/courses/${course.slug}/aat` },
    { label: 'Propose AAT', to: `/courses/${course.slug}/aat/proposal` },
    { label: 'Course Problems', to: `/courses/${course.slug}/problems` },
    { label: 'Live Sessions', to: `/courses/${course.slug}/sessions` },
    { label: 'My Attendance', to: `/courses/${course.slug}/attendance` },
    { label: 'Discussions', to: `/courses/${course.slug}/discussions` },
    { label: 'Announcements', to: `/courses/${course.slug}/announcements` },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs text-muted-foreground">
            <Link to="/courses" className="hover:text-foreground">My courses</Link> / {course.code}
          </div>
          <h1 className="font-display text-2xl font-semibold mt-1">{course.title}</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Student course workspace · {course.instructor}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-medium self-start">
          {course.progress}% Complete
        </span>
      </div>

      {/* Primary Tab Bar + More Dropdown */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border pb-2">
        {primaryTabs.map((t) => (
          <Link
            key={t.label}
            to={t.to}
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              t.active ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
            }`}
          >
            {t.label}
          </Link>
        ))}

        <div className="relative">
          <button
            onClick={() => setMoreOpen((v) => !v)}
            className="px-3.5 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 inline-flex items-center gap-1.5"
          >
            <MoreHorizontal className="w-4 h-4" /> More <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {moreOpen && (
            <div className="absolute left-0 mt-1 w-52 rounded-lg border border-border bg-popover shadow-xl z-40 p-1">
              {moreLinks.map((m) => (
                <Link
                  key={m.to}
                  to={m.to}
                  onClick={() => setMoreOpen(false)}
                  className="block px-3 py-2 rounded-md text-sm hover:bg-secondary/60"
                >
                  {m.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overview / Content */}
      {(subRoute === '' || subRoute === '/lessons') && (
        <div className="space-y-6">
          {subRoute === '' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Lessons', value: course.totalLessons },
                  { label: 'Completed', value: course.completedLessons },
                  { label: 'Duration', value: course.duration },
                  { label: 'Course XP', value: `${course.xpTotal} XP` },
                ].map((k) => (
                  <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
                    <div className="text-xs text-muted-foreground">{k.label}</div>
                    <div className="text-xl font-semibold mt-1">{k.value}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="font-semibold text-sm mb-1.5">About this course</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.enrolledCount.toLocaleString()} enrolled</span>
                  <span className="inline-flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.category}</span>
                </div>
              </div>
            </>
          )}

          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <h2 className="font-display font-semibold text-base">Curriculum</h2>
            {course.modules.map((mod) => {
              const expanded = openModule === mod.id;
              return (
                <div key={mod.id} className="rounded-lg border border-border overflow-hidden">
                  <button
                    onClick={() => setOpenModule(expanded ? '' : mod.id)}
                    className="w-full px-4 py-3 bg-secondary/30 flex items-center justify-between text-sm font-medium text-left"
                  >
                    <span>{mod.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? '' : '-rotate-90'}`} />
                  </button>
                  {expanded && (
                    <div className="divide-y divide-border">
                      {mod.lessons.map((l) => (
                        <Link
                          key={l.id}
                          to={
                            l.type === 'quiz'
                              ? `/courses/${course.slug}/quiz/${l.id}/review/att-101`
                              : l.type === 'problem'
                              ? `/problems/two-sum-variants/solve`
                              : `/courses/${course.slug}/lessons/${l.id}`
                          }
                          className="px-4 py-3 flex items-center justify-between hover:bg-secondary/25 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {l.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                            ) : (
                              <PlayCircle className="w-4 h-4 text-primary shrink-0" />
                            )}
                            <div>
                              <div className="text-sm font-medium">{l.title}</div>
                              <div className="text-xs text-muted-foreground capitalize">
                                {l.type} · {l.duration} {l.score ? `· Score ${l.score}` : ''}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-primary">+{l.xp} XP</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* My Grades */}
      {subRoute === '/grades' && (
        <div className="space-y-5">
          <div className="rounded-lg border border-primary/30 bg-primary/10 p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-primary font-medium">Course total</div>
              <div className="text-2xl font-display font-bold mt-0.5">44.0 / 50 (88.0%)</div>
            </div>
            <div className="text-xs text-muted-foreground">
              CIE-1: best 1 of 3 → 25 marks · CIE-2: best 1 of 3 → 25 marks
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Overall Grade', value: '88.0%' },
              { label: 'Total Points', value: '44 / 50' },
              { label: 'Submitted', value: '4' },
              { label: 'Graded', value: '4' },
            ].map((k) => (
              <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
                <div className="text-xs text-muted-foreground">{k.label}</div>
                <div className="text-xl font-semibold mt-1">{k.value}</div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            {['All Grades', 'Assignments', 'Quizzes', 'Sessions'].map((f) => (
              <button
                key={f}
                onClick={() => setGradeFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  gradeFilter === f ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 text-muted-foreground'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-border text-xs text-muted-foreground bg-secondary/20">
                <tr>
                  <th className="p-3">Status</th>
                  <th className="p-3">Title & Feedback</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { status: 'Graded', title: 'CIE-1 Practice Assessment', type: 'Quizzes', date: 'Dec 24, 2026', score: '22.0 / 25', pct: '88.0%' },
                  { status: 'Graded', title: 'CIE-2 Algorithmic Lab', type: 'Assignments', date: 'Dec 15, 2026', score: '22.0 / 25', pct: '88.0%' },
                ]
                  .filter((r) => gradeFilter === 'All Grades' || r.type === gradeFilter)
                  .map((r) => (
                    <tr key={r.title} className="hover:bg-secondary/20">
                      <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-xs">{r.status}</span></td>
                      <td className="p-3 font-medium">{r.title}</td>
                      <td className="p-3 text-muted-foreground">{r.type}</td>
                      <td className="p-3 text-muted-foreground">{r.date}</td>
                      <td className="p-3 font-mono">{r.score}</td>
                      <td className="p-3 font-semibold text-primary">{r.pct}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Course Plan (10 tabs) */}
      {subRoute === '/course-plan' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-border bg-card p-4 text-sm">
            <div><span className="text-xs text-muted-foreground block">Course Code</span><strong>{course.code}</strong></div>
            <div><span className="text-xs text-muted-foreground block">Credits</span><strong>3</strong></div>
            <div><span className="text-xs text-muted-foreground block">L-T-P</span><strong>2-0-2</strong></div>
            <div><span className="text-xs text-muted-foreground block">Faculty</span><strong>{course.instructor}</strong></div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Outcomes', 'Lectures', 'Tutorial', 'Lab', 'Self-Study', 'AAT', 'WK/SDG', 'Assessment', 'Resources', 'Methods'].map((t) => (
              <button
                key={t}
                onClick={() => setPlanTab(t)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  planTab === t ? 'bg-primary text-primary-foreground' : 'bg-secondary/40 text-muted-foreground'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
            <strong className="text-foreground block mb-2">{planTab} Plan</strong>
            Structured NBA/OBE syllabus mapping for {course.title} ({course.code}), aligned with CO-PO attainment, weekly lecture cadence, and SDG indicators.
          </div>
        </div>
      )}

      {/* AAT & Proposal */}
      {(subRoute === '/aat' || subRoute === '/aat/proposal') && (
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-base">
                {subRoute === '/aat/proposal' ? 'Propose your AAT' : 'Alternate Assessment Task (AAT)'}
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Upload quota: <strong>0.0 MB of 2048.0 MB</strong> used · Weekly checkpoints active
              </p>
            </div>
            <Link
              to={subRoute === '/aat' ? `/courses/${course.slug}/aat/proposal` : `/courses/${course.slug}/aat`}
              className="px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
            >
              {subRoute === '/aat' ? 'Propose your AAT' : 'Back to AAT checkpoints'}
            </Link>
          </div>
          {subRoute === '/aat/proposal' && (
            <div className="rounded-lg border border-border bg-card p-5 space-y-3">
              <div className="text-sm font-medium">Examples of the standard expected (20 marks · WP1–WP6)</div>
              <div className="p-4 rounded-md border border-border bg-secondary/25 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium">Urban Stormwater Runoff & IoT Sensor Optimization</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Tags: WP1, WP2, WP3, WP6 · 12-week timeline</div>
                </div>
                <button
                  onClick={() => notify('Template adapted', 'Example AAT proposal loaded into your draft.')}
                  className="px-3 py-1.5 rounded-md border border-border hover:bg-secondary text-xs font-medium shrink-0"
                >
                  Adapt this example...
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Discussions */}
      {subRoute === '/discussions' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {['All', 'Unanswered', 'Resolved', 'My posts'].map((f) => (
                <button
                  key={f}
                  onClick={() => setDiscFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    discFilter === f ? 'bg-primary text-primary-foreground' : 'bg-secondary/40 text-muted-foreground'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              onClick={() => notify('Doubt composer', 'New doubt thread opened for this course.', 'info')}
              className="px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium"
            >
              Ask a doubt
            </button>
          </div>
          <div className="rounded-lg border border-border bg-card divide-y divide-border">
            {[
              { title: 'Time complexity of Dijkstra with dense vs sparse graphs?', lesson: 'Dijkstra & Bellman-Ford', votes: 14, resolved: true },
              { title: 'Clarification on CIE-1 best 1 of 3 grading calculation', lesson: 'General', votes: 9, resolved: true },
            ].map((d) => (
              <div key={d.title} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium">{d.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">Tag: {d.lesson} · Resolved</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border text-xs">
                  <ArrowUp className="w-3.5 h-3.5 text-primary" /> {d.votes}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Course Problems / Competitive / Sessions / Attendance / Announcements / Assignments / Quizzes */}
      {['/problems', '/competitive', '/quiz', '/sessions', '/attendance', '/announcements', '/assignments'].includes(subRoute) && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <div className="flex items-center gap-2 font-semibold text-base capitalize">
            {subRoute === '/announcements' ? <Megaphone className="w-4 h-4 text-primary" /> : <Code2 className="w-4 h-4 text-primary" />}
            {subRoute.replace('/', '')}
          </div>
          {subRoute === '/attendance' ? (
            <div className="text-sm">
              Your attendance in <strong>{course.title}</strong> is <strong className="text-success">92.5%</strong> (37 / 40 classes attended — meets 85% requirement).
            </div>
          ) : subRoute === '/problems' || subRoute === '/competitive' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROBLEMS.map((p) => (
                <Link key={p.slug} to={`/problems/${p.slug}`} className="p-4 rounded-md border border-border hover:border-primary/40">
                  <div className="font-medium text-sm">{p.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{p.difficulty} · {p.topic}</div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              All items for {course.title} ({course.code}) are up to date.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
