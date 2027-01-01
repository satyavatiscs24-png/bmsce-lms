import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Code2,
  Flame,
  MessageSquare,
  Snowflake,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, LEADERBOARD_STUDENTS } from '../data/mockData';

const WEEK_DAYS = [
  { day: 'S', status: 'practised' },
  { day: 'M', status: 'practised' },
  { day: 'T', status: 'freeze' },
  { day: 'W', status: 'practised' },
  { day: 'T', status: 'missed' },
  { day: 'F', status: 'today' },
  { day: 'S', status: 'upcoming' },
];

export function DashboardPage() {
  const { profile, xp, weeklyTarget, setWeeklyTarget } = useApp();
  const [showGamification, setShowGamification] = useState(true);

  const enrolledCourses = COURSES.filter((c) => c.isEnrolled);
  const xpPercent = Math.round(((xp - 7500) / (12500 - 7500)) * 100);

  return (
    <div className="space-y-6">
      {/* Greeting & Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight">
            Good morning, {profile.displayName}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here is your learning progress, upcoming assessments, and readiness summary.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-success/10 border border-success/25 text-success text-xs font-medium self-start sm:self-auto">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>All caught up — no overdue assignments right now.</span>
        </div>
      </div>

      {/* Your Progress 2-Col Summary Cards */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Your progress
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/courses"
            className="p-5 rounded-lg border border-border bg-card hover:border-primary/40 transition-colors flex items-center justify-between"
          >
            <div>
              <div className="text-xs text-muted-foreground">Courses</div>
              <div className="text-xl font-semibold mt-1">3 Courses in progress</div>
              <div className="text-xs text-primary mt-1 inline-flex items-center gap-1">
                View enrolled courses <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="w-11 h-11 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
          </Link>

          <Link
            to="/assignments"
            className="p-5 rounded-lg border border-border bg-card hover:border-primary/40 transition-colors flex items-center justify-between"
          >
            <div>
              <div className="text-xs text-muted-foreground">Assignments</div>
              <div className="text-xl font-semibold mt-1">None yet</div>
              <div className="text-xs text-muted-foreground mt-1">No pending submissions due today</div>
            </div>
            <div className="w-11 h-11 rounded-lg bg-secondary text-muted-foreground flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </div>

      {/* 2-Column Split: My courses + Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-lg border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-base">My courses</h2>
            <Link to="/courses" className="text-xs font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {enrolledCourses.map((c) => (
              <Link
                key={c.slug}
                to={`/courses/${c.slug}`}
                className="flex items-center gap-4 p-3.5 rounded-lg border border-border bg-secondary/25 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/15 border border-primary/30 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {c.shortBadge}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{c.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {c.instructor} · {c.completedLessons}/{c.totalLessons} lessons
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${c.progress}%` }} />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground w-9 text-right">
                      {c.progress}%
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-border bg-card p-5">
          <h2 className="font-display font-semibold text-base mb-4">Quick actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Browse courses', to: '/courses', icon: BookOpen },
              { label: 'Practice problems', to: '/problems', icon: Code2 },
              { label: 'Contests', to: '/contests', icon: Trophy },
              { label: 'Skill analytics', to: '/analytics', icon: BarChart3 },
              { label: 'AI interviews', to: '/interviews', icon: MessageSquare },
              { label: 'Assignments', to: '/assignments', icon: ClipboardList },
            ].map((q) => (
              <Link
                key={q.label}
                to={q.to}
                className="p-3.5 rounded-lg border border-border bg-secondary/25 hover:bg-secondary/60 hover:border-primary/40 transition-colors flex flex-col gap-2"
              >
                <q.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{q.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="font-display font-semibold text-base mb-3">Recent activity</h2>
        <div className="divide-y divide-border">
          {[
            { title: 'Solved Two Sum with Index Pairs', meta: 'Accepted · 120 ms · +100 XP', time: '2 hours ago', to: '/problems/two-sum-variants' },
            { title: 'Completed CIE-1 Practice Assessment', meta: 'Competitive Coding · Score 22/25 (88.0%)', time: 'Yesterday', to: '/courses/competitive-coding/grades' },
            { title: 'Reviewed Pre-Aptitude Diagnostic', meta: 'Placement Readiness System · 54.3 / 100', time: '3 days ago', to: '/placement/me/aptitude' },
          ].map((act) => (
            <Link key={act.title} to={act.to} className="py-3 flex items-center justify-between gap-4 hover:text-primary transition-colors">
              <div>
                <div className="text-sm font-medium">{act.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{act.meta}</div>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{act.time}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Levels, streaks and rankings */}
      <div className="rounded-lg border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-base">Levels, streaks and rankings</h2>
          <button
            onClick={() => setShowGamification((v) => !v)}
            className="text-xs font-medium px-2.5 py-1 rounded-md border border-border hover:bg-secondary"
          >
            {showGamification ? 'Hide' : 'Show'}
          </button>
        </div>

        {showGamification && (
          <div className="space-y-6">
            {/* Level 8 Architect + This week */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-4 rounded-lg border border-border bg-secondary/25">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">Current rank</div>
                    <div className="font-display font-semibold text-lg mt-0.5">Level 8 · Architect</div>
                  </div>
                  <span className="text-sm font-semibold text-primary">{xp.toLocaleString()} XP</span>
                </div>
                <div className="mt-3 h-2.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, Math.max(5, xpPercent))}%` }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>7,500 XP</span>
                  <span>{(12500 - xp).toLocaleString()} XP to Level 9</span>
                  <span>12,500 XP</span>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-border bg-secondary/25">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">This week</span>
                  <select
                    value={weeklyTarget}
                    onChange={(e) => setWeeklyTarget(e.target.value)}
                    className="text-xs px-2.5 py-1 rounded-md border border-border bg-background outline-none"
                  >
                    <option>No weekly goal</option>
                    <option>3 problems / week</option>
                    <option>5 problems / week</option>
                    <option>7 problems / week</option>
                    <option>10 problems / week</option>
                    <option>15 problems / week</option>
                  </select>
                </div>
                <div className="flex items-center justify-between gap-2">
                  {WEEK_DAYS.map((d, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border ${
                          d.status === 'practised'
                            ? 'bg-success/20 border-success/50 text-success'
                            : d.status === 'freeze'
                            ? 'bg-sky-500/15 border-sky-500/40 text-sky-400'
                            : d.status === 'today'
                            ? 'bg-primary/20 border-primary text-primary'
                            : 'bg-secondary border-border text-muted-foreground'
                        }`}
                      >
                        {d.status === 'freeze' ? <Snowflake className="w-3.5 h-3.5" /> : d.day}
                      </div>
                      <span className="text-[10px] text-muted-foreground capitalize">{d.status}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-warning" />
                  Longest streak: <strong className="text-foreground">3 days</strong>
                </div>
              </div>
            </div>

            {/* Daily practice, Recent badges, XP leaderboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-border bg-secondary/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Daily practice
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-medium">
                      +100 XP
                    </span>
                  </div>
                  <div className="font-semibold text-sm mt-2">Two Sum with Index Pairs</div>
                  <div className="text-xs text-muted-foreground mt-1">Beginner · Arrays & Hashing</div>
                </div>
                <Link
                  to="/problems/two-sum-variants/solve"
                  className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
                >
                  Solve now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-4 rounded-lg border border-border bg-secondary/25">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Recent badges
                  </span>
                  <Link to="/profile#badges" className="text-xs text-primary hover:underline">
                    View all (3)
                  </Link>
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: 'Skill Specialist', tier: 'Rare', color: 'text-sky-400' },
                    { name: 'Skill Apprentice', tier: 'Uncommon', color: 'text-emerald-400' },
                    { name: 'Skill Explorer', tier: 'Common', color: 'text-muted-foreground' },
                  ].map((b) => (
                    <div key={b.name} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <Award className={`w-4 h-4 ${b.color}`} />
                        <span>{b.name}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">{b.tier}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg border border-border bg-secondary/25">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    XP leaderboard
                  </span>
                  <Link to="/leaderboard" className="text-xs text-primary hover:underline">
                    Full board
                  </Link>
                </div>
                <div className="space-y-2">
                  {LEADERBOARD_STUDENTS.slice(0, 5).map((s) => (
                    <div key={s.rank} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        <span className="w-4 text-muted-foreground font-mono">#{s.rank}</span>
                        <span className="w-6 h-6 rounded-full bg-primary/15 text-primary font-semibold flex items-center justify-center text-[10px]">
                          {s.initials}
                        </span>
                        <span className="font-medium">{s.name}</span>
                      </span>
                      <span className="font-mono text-muted-foreground">{s.xp.toLocaleString()} XP</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
