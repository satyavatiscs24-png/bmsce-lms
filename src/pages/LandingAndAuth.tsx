import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  CodeXml,
  Compass,
  Database,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0"
        style={{
          background: 'linear-gradient(135deg, rgb(239, 68, 68) 0%, rgb(249, 115, 22) 52%, rgb(34, 197, 94) 100%)',
        }}
      >
        <CodeXml className="w-4 h-4" />
      </div>
      <span className="font-display font-bold text-lg bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-500 bg-clip-text text-transparent">
        BMSCE LMS
      </span>
    </div>
  );
}

export function LandingPage() {
  const [stakeholderTab, setStakeholderTab] = useState<'Faculty' | 'Students' | 'Placements' | 'Leadership'>('Faculty');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('#approach');
  const { notify } = useApp();

  const stakeholderContent = {
    Faculty: {
      eyebrow: 'For teaching staff',
      title: 'Less paperwork. More teaching.',
      desc: 'Course planning, marking and evidence are brought together as you teach.',
    },
    Students: {
      eyebrow: 'For students',
      title: 'Learn, practise and track progress.',
      desc: 'Find course material, complete practical work and prepare for placements in one workspace.',
    },
    Placements: {
      eyebrow: 'For placement teams',
      title: 'A clearer view of readiness.',
      desc: 'Follow practice and assessment progress across your cohort.',
    },
    Leadership: {
      eyebrow: 'For department leaders',
      title: 'Evidence for every review.',
      desc: 'See course outcomes and reporting across the department.',
    },
  };

  return (
    <div className="min-h-screen font-sans antialiased bg-white text-zinc-900">
      {/* Sticky Top Header (Light) */}
      <header className="sticky top-0 z-40 h-16 bg-white/90 backdrop-blur-md border-b border-zinc-200/80 px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        <a href="#" className="shrink-0">
          <BrandMark />
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {[
            { label: 'Our approach', href: '#approach' },
            { label: 'What it does', href: '#features' },
            { label: "Who it's for", href: '#stakeholders' },
            { label: 'Accreditation', href: '#obe' },
            { label: 'Trust & security', href: '#trust' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActiveNav(item.href)}
              className={`transition-colors ${
                activeNav === item.href ? 'text-purple-700 font-semibold' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-3.5 py-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-900"
          >
            Sign In
          </Link>
          <button
            onClick={() => setWalkthroughOpen(true)}
            className="px-4 py-2 rounded-full text-white text-sm font-medium inline-flex items-center gap-1.5 shadow-sm hover:opacity-95 transition-opacity"
            style={{
              background: 'linear-gradient(90deg, rgb(239, 68, 68) 0%, rgb(249, 115, 22) 52%, rgb(34, 197, 94) 100%)',
            }}
          >
            Request a walkthrough <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section (Light pastel warm-to-mint radial gradient) */}
      <section
        className="px-4 sm:px-8 lg:px-12 pt-16 pb-14 border-b border-zinc-200/70"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(254, 215, 170, 0.42), transparent 48%), radial-gradient(circle at 82% 28%, rgba(187, 247, 208, 0.42), transparent 50%), linear-gradient(180deg, #fffdfb 0%, #f8fafc 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-800 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            AI that assists. People who decide.
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 leading-[1.1]">
            Teaching, assessment and accreditation in{' '}
            <span className="text-purple-800">one place</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            A single platform for engineering departments — built so that AI carries the routine work, and your faculty keep every judgement that matters.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => setWalkthroughOpen(true)}
              className="px-6 py-3 rounded-full text-white text-sm font-medium inline-flex items-center gap-2 shadow-md hover:opacity-95 transition-opacity"
              style={{
                background: 'linear-gradient(90deg, rgb(239, 68, 68) 0%, rgb(249, 115, 22) 52%, rgb(34, 197, 94) 100%)',
              }}
            >
              Request a walkthrough <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/login"
              className="px-6 py-3 rounded-full bg-white border border-zinc-200 text-zinc-800 text-sm font-medium hover:bg-zinc-50 shadow-sm"
            >
              Sign in
            </Link>
          </div>

          {/* 4 Trust Items */}
          <div className="mt-12 pt-8 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-medium text-zinc-700">
            {[
              'Every AI judgement reviewed by a person',
              'Outcome attainment from real coursework',
              'Runs on your own infrastructure',
              'One platform, one login, one record',
            ].map((t) => (
              <div key={t} className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t}</span>
              </div>
            ))}
          </div>

          {/* Built for Strip */}
          <div className="mt-10 pt-6 border-t border-zinc-200/60">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3">
              BUILT FOR INDIAN ENGINEERING EDUCATION
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-zinc-600 font-medium">
              <span>Outcome-based education</span>
              <span>•</span>
              <span>NBA-aligned reporting</span>
              <span>•</span>
              <span>Washington Accord graduate attributes</span>
              <span>•</span>
              <span>Autonomous &amp; affiliated curricula</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: #approach (Dark #0E0E11 band) */}
      <section id="approach" className="bg-[#0E0E11] text-zinc-100 py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">Our approach to AI</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              AI does the work. You keep the judgement.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              AI drafts, suggests and prepares; a teacher decides. Nothing a student is graded on, and nothing an accreditation report claims, is ever settled by a machine on its own.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {[
              {
                icon: CheckCircle2,
                title: 'A teacher confirms every mark',
                desc: 'AI proposes a score and shows its reasoning. It is a suggestion until a faculty member accepts it, and the record says who did.',
              },
              {
                icon: Sparkles,
                title: 'Help that makes students think',
                desc: 'Students get guidance, hints and questions back to support their understanding.',
              },
              {
                icon: ShieldCheck,
                title: 'Work you can stand behind',
                desc: 'Assessment helps establish what a student genuinely did, making attainment figures worth reporting.',
              },
              {
                icon: Database,
                title: 'Nothing invented',
                desc: 'Reports are built from the coursework that actually happened. Gaps in evidence are shown plainly.',
              },
            ].map((card) => (
              <div key={card.title} className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="w-9 h-9 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-purple-400 mb-4">
                  <card.icon className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-base text-white">{card.title}</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: #features (Light lavender/off-white band) */}
      <section id="features" className="bg-[#F6F4FA] text-zinc-900 py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Everything a department runs, joined up
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-2">
              Teaching, practical work, assessment, placement preparation and accreditation in one platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {[
              {
                icon: BookOpen,
                title: 'Teaching & coursework',
                bullets: [
                  'Course material, lessons and practical work in one place',
                  'Hands-on programming without anything to install',
                  'Live sessions where a class works together',
                ],
              },
              {
                icon: Award,
                title: 'Assessment',
                bullets: [
                  'Internal assessment, practicals and projects, marked in one system',
                  'AI-assisted marking that a teacher always confirms',
                  'Rubrics published so a score can be explained',
                ],
              },
              {
                icon: Compass,
                title: 'Outcomes & reporting',
                bullets: [
                  'Outcome attainment computed from work students actually did',
                  'Course plans and evidence assembled as you teach',
                  'Reports ready when a review asks for them',
                ],
              },
              {
                icon: Trophy,
                title: 'Career readiness',
                bullets: [
                  'Practice that mirrors how students are actually recruited',
                  'A readiness picture per student, built up over years',
                  'Placement teams see where a cohort genuinely stands',
                ],
              },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-xl bg-white border border-purple-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg">{f.title}</h3>
                <ul className="mt-3 space-y-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-zinc-600">
                      <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: #stakeholders (Dark band) */}
      <section id="stakeholders" className="bg-[#0E0E11] text-zinc-100 py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">Built for everyone</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
            One platform, four points of view
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-2">
            The same record, seen the way each role needs to see it.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {(['Faculty', 'Students', 'Placements', 'Leadership'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setStakeholderTab(role)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  stakeholderTab === role
                    ? 'bg-purple-600 text-white'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="mt-6 p-8 rounded-xl border border-zinc-800 bg-zinc-900/60">
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">
              {stakeholderContent[stakeholderTab].eyebrow}
            </div>
            <h3 className="font-display text-2xl font-bold text-white mt-2">
              {stakeholderContent[stakeholderTab].title}
            </h3>
            <p className="text-sm text-zinc-400 mt-2 max-w-2xl">
              {stakeholderContent[stakeholderTab].desc}
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: #obe (Light lavender/off-white band) */}
      <section id="obe" className="bg-[#F6F4FA] text-zinc-900 py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-700">Outcome-based education</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Built around outcomes</h2>
          <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-2xl">
            Course outcomes, their mapping to programme outcomes, and attainment are part of how a course is taught.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {[
              { title: 'Attainment from real assessment', desc: 'Computed directly from CIEs, labs, quizzes, and AAT evidence.' },
              { title: 'Documentation as a by-product', desc: 'Course plans and attainment files build naturally during the semester.' },
              { title: 'Gaps shown, not hidden', desc: 'Missing evidence is surfaced clearly so faculty can intervene early.' },
            ].map((o) => (
              <div key={o.title} className="p-6 rounded-xl bg-white border border-purple-100 shadow-sm">
                <h3 className="font-semibold text-base">{o.title}</h3>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: #trust (Dark band) */}
      <section id="trust" className="bg-[#0E0E11] text-zinc-100 py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Student data is not the product</h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-2">
            An institution&apos;s academic record is among the most sensitive data it holds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {[
              { icon: Database, title: 'Hosted by you', desc: 'Runs on institutional infrastructure with full ownership.' },
              { icon: Users, title: 'Access by role', desc: 'Strict separation between student, faculty, and placement views.' },
              { icon: ShieldCheck, title: 'Every change recorded', desc: 'Auditable logs for grading, proctoring, and approvals.' },
              { icon: Lock, title: 'No selling of data', desc: 'Zero third-party ad tracking or commercial data resale.' },
            ].map((t) => (
              <div key={t.title} className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <t.icon className="w-5 h-5 text-purple-400 mb-3" />
                <h3 className="font-semibold text-base text-white">{t.title}</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA & Footer (Light band) */}
      <footer className="bg-white text-zinc-900 border-t border-zinc-200 py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 rounded-2xl bg-[#F6F4FA] border border-purple-100 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-2xl font-bold">See it against your own curriculum</h2>
              <p className="text-sm text-zinc-600 mt-1">
                Bring a syllabus and we will walk through what this would look like for your department.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => setWalkthroughOpen(true)}
                className="px-5 py-2.5 rounded-full text-white text-sm font-medium"
                style={{
                  background: 'linear-gradient(90deg, rgb(239, 68, 68) 0%, rgb(249, 115, 22) 52%, rgb(34, 197, 94) 100%)',
                }}
              >
                Request a walkthrough
              </button>
              <Link to="/login" className="px-5 py-2.5 rounded-full bg-white border border-zinc-200 text-sm font-medium">
                Sign in
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm pb-8 border-b border-zinc-200">
            <div>
              <BrandMark />
              <p className="text-xs text-zinc-500 mt-3">
                Unified learning, competitive coding, and placement readiness for engineering departments.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-3">Platform</div>
              <div className="space-y-2 text-xs text-zinc-600">
                <a href="#approach" className="block hover:text-zinc-900">Our approach</a>
                <a href="#features" className="block hover:text-zinc-900">What it does</a>
                <a href="#stakeholders" className="block hover:text-zinc-900">Who it&apos;s for</a>
                <a href="#obe" className="block hover:text-zinc-900">Accreditation</a>
                <a href="#trust" className="block hover:text-zinc-900">Trust &amp; security</a>
              </div>
            </div>
            <div>
              <div className="font-semibold mb-3">Company</div>
              <div className="space-y-2 text-xs text-zinc-600">
                <button onClick={() => setWalkthroughOpen(true)} className="block hover:text-zinc-900">
                  Request a walkthrough
                </button>
                <Link to="/login" className="block hover:text-zinc-900">Sign in</Link>
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-zinc-500">
            © 2026 B.M.S. College of Engineering. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Request a walkthrough modal */}
      {walkthroughOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setWalkthroughOpen(false);
              notify('Walkthrough requested', 'Our team will reach out with scheduling options.');
            }}
            className="w-full max-w-md rounded-xl bg-white text-zinc-900 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-lg">Request a walkthrough</h3>
              <button type="button" onClick={() => setWalkthroughOpen(false)}>
                <X className="w-4 h-4 text-zinc-500" />
              </button>
            </div>
            <input required placeholder="Full name" className="w-full px-3 py-2 rounded-md border border-zinc-300 text-sm" />
            <input required type="email" placeholder="Work email" className="w-full px-3 py-2 rounded-md border border-zinc-300 text-sm" />
            <input required placeholder="Department" className="w-full px-3 py-2 rounded-md border border-zinc-300 text-sm" />
            <textarea rows={3} placeholder="Notes (optional)" className="w-full px-3 py-2 rounded-md border border-zinc-300 text-sm" />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full text-white text-sm font-medium"
              style={{
                background: 'linear-gradient(90deg, rgb(239, 68, 68) 0%, rgb(249, 115, 22) 52%, rgb(34, 197, 94) 100%)',
              }}
            >
              Submit request
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export function LoginPage() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usn, setUsn] = useState('');
  const [department, setDepartment] = useState('Computer Science and Engineering');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'signin') {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error || 'Sign in failed.');
        return;
      }
      navigate('/dashboard');
    } else {
      const res = register(name, email, password, usn, department);
      if (!res.ok) {
        setError(res.error || 'Registration failed.');
        return;
      }
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0B12] text-zinc-100 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Auth Card */}
      <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          <Link to="/" className="inline-block">
            <BrandMark />
          </Link>

          <div>
            <h1 className="font-display text-2xl font-semibold">
              {mode === 'signin' ? 'Sign in' : 'Create student account'}
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              {mode === 'signin'
                ? 'Enter any email address to sign in directly — no password check required.'
                : 'Register with your name, email, and USN for an independent student workspace.'}
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Full name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Rao"
                    className="w-full px-3 py-2 rounded-md border border-zinc-800 bg-zinc-900 text-sm outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">USN</label>
                    <input
                      value={usn}
                      onChange={(e) => setUsn(e.target.value.toUpperCase())}
                      placeholder="1BM24CS001"
                      className="w-full px-3 py-2 rounded-md border border-zinc-800 bg-zinc-900 text-sm font-mono outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-zinc-800 bg-zinc-900 text-sm outline-none"
                    >
                      <option>Computer Science and Engineering</option>
                      <option>Information Science and Engineering</option>
                      <option>AI &amp; ML</option>
                      <option>Electronics &amp; Communication</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">
                Email address {mode === 'signin' && <span className="text-zinc-500">(optional — leave blank for instant access)</span>}
              </label>
              <input
                required={mode === 'signup'}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@bmsce.ac.in"
                className="w-full px-3 py-2 rounded-md border border-zinc-800 bg-zinc-900 text-sm outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-zinc-400">
                  Password {mode === 'signin' && <span className="text-zinc-500">(optional)</span>}
                </label>
              </div>
              <div className="relative">
                <input
                  required={mode === 'signup'}
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 pr-10 rounded-md border border-zinc-800 bg-zinc-900 text-sm outline-none focus:ring-2 focus:ring-purple-500/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-200"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-purple-400 text-zinc-950 font-semibold text-sm hover:bg-purple-300 transition-colors"
            >
              {mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {mode === 'signin' && (
            <div className="space-y-3 pt-2 border-t border-zinc-800">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('manshikumari.cs24@bmsce.ac.in');
                    setPassword('Practice@2026');
                  }}
                  className="py-2 px-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium"
                >
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('manshikumari.cs24@bmsce.ac.in');
                    setPassword('Practice@2026');
                  }}
                  className="py-2 px-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium"
                >
                  GitHub
                </button>
              </div>
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>These options use the project&apos;s practice sign-in.</span>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('manshikumari.cs24@bmsce.ac.in');
                    setPassword('Practice@2026');
                  }}
                  className="text-purple-400 hover:underline font-medium"
                >
                  Use practice account
                </button>
              </div>
            </div>
          )}

          <div className="text-xs text-center text-zinc-400">
            {mode === 'signin' ? (
              <>
                Don&apos;t have an account?{' '}
                <button onClick={() => { setMode('signup'); setError(''); }} className="text-purple-400 hover:underline font-medium">
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already registered?{' '}
                <button onClick={() => { setMode('signin'); setError(''); }} className="text-purple-400 hover:underline font-medium">
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Info Panel */}
      <div className="hidden lg:flex lg:col-span-7 bg-[#14111D] border-l border-zinc-800/80 p-12 flex-col justify-center">
        <div className="max-w-lg space-y-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">BMSCE LMS</div>
          <h2 className="font-display text-3xl font-bold text-white">
            Academic learning and coding practice, unified.
          </h2>
          <div className="space-y-4">
            {[
              { icon: Code2, title: 'Proctored Contest & SEB Exams', desc: 'Section A MCQs and Section B coding problems with integrity scoring.' },
              { icon: Trophy, title: 'Skill & CIE Analytics', desc: 'Track your mastery across courses, CIE assessments, and coding arenas.' },
              { icon: Compass, title: 'Isolated Student Sessions', desc: 'Every student registers independently with private progress and submissions.' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 flex gap-3.5">
                <item.icon className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">{item.title}</div>
                  <div className="text-xs text-zinc-400 mt-1">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
