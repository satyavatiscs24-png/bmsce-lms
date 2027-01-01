import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2, MessageSquare, Minimize2, Play, ShieldAlert } from 'lucide-react';
import { COURSES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function LessonPlayerPage() {
  const { slug, lessonId } = useParams();
  const { notify } = useApp();
  const course = COURSES.find((c) => c.slug === slug) || COURSES[1];
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const current = allLessons.find((l) => l.id === lessonId) || allLessons[0];
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && focusMode) setFocusMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusMode]);

  return (
    <div className={`${focusMode ? 'fixed inset-0 z-50 bg-background p-6 overflow-y-auto' : ''} flex flex-col lg:flex-row gap-6`}>
      {!focusMode && (
        <aside className="w-full lg:w-72 shrink-0 rounded-lg border border-border bg-card p-4 space-y-4 h-fit">
          <Link to={`/courses/${course.slug}`} className="text-xs text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to course
          </Link>
          <div>
            <div className="text-xs text-muted-foreground">Course progress</div>
            <div className="text-sm font-semibold mt-0.5">{course.progress}% Complete</div>
            <div className="mt-1.5 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${course.progress}%` }} />
            </div>
          </div>
          <div className="space-y-2">
            {course.modules.map((m) => (
              <div key={m.id}>
                <div className="text-xs font-semibold text-muted-foreground mb-1">{m.title}</div>
                <div className="space-y-1">
                  {m.lessons.map((l) => (
                    <Link
                      key={l.id}
                      to={`/courses/${course.slug}/lessons/${l.id}`}
                      className={`flex items-center justify-between px-2.5 py-2 rounded-md text-xs ${
                        l.id === current?.id ? 'bg-primary/15 text-primary font-medium' : 'hover:bg-secondary/50'
                      }`}
                    >
                      <span className="truncate">{l.title}</span>
                      {l.completed && <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-border text-xs text-muted-foreground flex justify-between">
            <span>XP Earned</span>
            <strong className="text-primary">{course.xpTotal} XP</strong>
          </div>
        </aside>
      )}

      <div className="flex-1 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="px-2 py-0.5 rounded bg-secondary">Video Lesson</span>
              <span>{current?.duration}</span>
              <span className="text-primary font-mono">+{current?.xp} XP</span>
              {current?.completed && <span className="text-success font-medium">Completed</span>}
            </div>
            <h1 className="font-display text-xl font-semibold mt-1">{current?.title}</h1>
          </div>
          <button
            onClick={() => setFocusMode((v) => !v)}
            className="px-3 py-1.5 rounded-md border border-border bg-card hover:bg-secondary text-xs font-medium inline-flex items-center gap-1.5"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {focusMode ? 'Exit focus mode (Esc)' : 'Focus mode'}
          </button>
        </div>

        <div className="aspect-video rounded-lg border border-border bg-black/80 flex flex-col items-center justify-center text-center p-6">
          <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 text-primary flex items-center justify-center mb-3">
            <Play className="w-6 h-6 ml-0.5" />
          </div>
          <div className="text-sm font-medium text-white">{current?.title}</div>
          <div className="text-xs text-zinc-400 mt-1">HTML5 Adaptive Stream · Captions (English) available</div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>Doubts about this lesson?</span>
          </div>
          <button
            onClick={() => notify('Doubt thread', 'Opened lesson Q&A composer.', 'info')}
            className="px-3 py-1.5 rounded-md border border-border hover:bg-secondary text-xs font-medium"
          >
            Ask about this lesson
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link to={`/courses/${course.slug}`} className="px-3.5 py-2 rounded-md border border-border text-xs font-medium">
            Back to Course
          </Link>
          <Link
            to={`/courses/${course.slug}`}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5"
          >
            Continue / Next <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuizReviewPage() {
  const { slug } = useParams();
  const [viewMode, setViewMode] = useState<'all' | 'one'>('all');
  const [activeQ, setActiveQ] = useState(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to={`/courses/${slug}`} className="text-xs text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to course
          </Link>
          <h1 className="font-display text-2xl font-semibold mt-1">Quiz Review & Integrity Report</h1>
        </div>
        <div className="flex rounded-md border border-border overflow-hidden">
          <button
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 text-xs font-medium ${viewMode === 'all' ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
          >
            All
          </button>
          <button
            onClick={() => setViewMode('one')}
            className={`px-3 py-1.5 text-xs font-medium ${viewMode === 'one' ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
          >
            One-by-One
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Score', value: '22 / 25' },
          { label: 'Pass %', value: '88.0%' },
          { label: 'Points', value: '22.0' },
          { label: 'XP Earned', value: '+150 XP' },
          { label: 'Time Spent', value: '31m 14s' },
        ].map((k) => (
          <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-lg font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Integrity Report */}
      <div className="rounded-lg border border-border bg-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-sm flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-warning" /> Integrity Report
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">
            Integrity score: 96%
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded bg-secondary/30">Tab switches: <strong>0</strong></div>
          <div className="p-3 rounded bg-secondary/30">Window blur events: <strong>1</strong></div>
          <div className="p-3 rounded bg-secondary/30">Copy/Paste attempts: <strong>0</strong></div>
          <div className="p-3 rounded bg-secondary/30">Fullscreen exits: <strong>0</strong></div>
        </div>
      </div>

      {/* Question Navigator */}
      <div className="rounded-lg border border-border bg-card p-5 space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Question Navigator</div>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setActiveQ(n)}
              className={`w-8 h-8 rounded-md text-xs font-mono font-medium border ${
                activeQ === n ? 'bg-primary text-primary-foreground border-primary' : 'bg-success/15 text-success border-success/30'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="p-4 rounded-md border border-border bg-secondary/20 text-sm">
          <div className="font-medium">Question {activeQ}: What is the worst-case time complexity of binary search on a sorted array of size N?</div>
          <div className="mt-2 text-xs text-success">Your answer: O(log N) · Correct (+1.0 pt)</div>
        </div>
      </div>
    </div>
  );
}
