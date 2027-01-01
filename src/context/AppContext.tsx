import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'error';
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  role: string;
  bio: string;
  institution: string;
  department: string;
  usn: string;
  github: string;
  linkedin: string;
  website: string;
  timezone: string;
  editorTheme: string;
  fontSize: string;
  appTheme: 'dark' | 'light' | 'system';
  publicProfile: boolean;
  showOnLeaderboard: boolean;
}

export interface RegisteredAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  usn: string;
  department: string;
  role: string;
}

export interface UserProject {
  id: string;
  title: string;
  description: string;
  category: string;
  batchYear: string;
  technologies: string;
  repoUrl: string;
  demoUrl: string;
  docsUrl: string;
  semester: string;
  createdAt: string;
}

export interface IntegrityState {
  tabSwitches: number;
  windowBlurs: number;
  pasteAttempts: number;
  fullscreenExits: number;
  events: { label: string; time: string; detail: string }[];
}

interface AppContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (t: 'dark' | 'light') => void;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => { ok: boolean; error?: string };
  register: (name: string, email: string, password: string, usn?: string, department?: string) => { ok: boolean; error?: string };
  logout: () => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (v: boolean) => void;
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  weeklyTarget: string;
  setWeeklyTarget: (v: string) => void;
  xp: number;
  addXp: (amount: number) => void;
  streak: number;
  bookmarkedPacks: string[];
  toggleBookmarkPack: (id: string) => void;
  completedPrepQuestions: string[];
  togglePrepQuestion: (id: string) => void;
  starredProblems: string[];
  toggleStarProblem: (slug: string) => void;
  projects: UserProject[];
  addProject: (p: Omit<UserProject, 'id' | 'createdAt'>) => void;
  notificationsRead: boolean;
  markAllNotificationsRead: () => void;
  integrity: IntegrityState;
  recordIntegrityEvent: (type: 'tab' | 'blur' | 'paste' | 'fullscreen', label: string) => void;
  toasts: ToastItem[];
  notify: (title: string, description?: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
}

function simpleHash(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

const DEFAULT_ACCOUNTS: RegisteredAccount[] = [
  {
    id: 'usr-practice-1',
    name: 'Manshi Kumari',
    email: 'manshikumari.cs24@bmsce.ac.in',
    passwordHash: simpleHash('Practice@2026'),
    usn: '1BM24CS142',
    department: 'Computer Science and Engineering',
    role: 'Student',
  },
];

const DEFAULT_PROFILE: UserProfile = {
  firstName: 'Student',
  lastName: '',
  displayName: 'Student',
  email: '',
  role: 'Student',
  bio: 'Undergraduate engineering student at BMSCE.',
  institution: 'BMS College of Engineering',
  department: 'Computer Science and Engineering',
  usn: '1BM24CS001',
  github: '',
  linkedin: '',
  website: '',
  timezone: 'Asia/Kolkata (IST)',
  editorTheme: 'Dark (VS Code)',
  fontSize: '14px',
  appTheme: 'dark',
  publicProfile: true,
  showOnLeaderboard: true,
};

const DEFAULT_INTEGRITY: IntegrityState = {
  tabSwitches: 0,
  windowBlurs: 0,
  pasteAttempts: 0,
  fullscreenExits: 0,
  events: [
    { label: 'Safe Exam session initialized', time: '08:30:00 am', detail: '100% Clean' },
  ],
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('bmsce_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [accounts, setAccounts] = useState<RegisteredAccount[]>(() => {
    const saved = localStorage.getItem('bmsce_accounts_v2');
    return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS;
  });

  const [currentEmail, setCurrentEmail] = useState<string>(() => {
    return localStorage.getItem('bmsce_session_email') || '';
  });

  const isAuthenticated = Boolean(currentEmail);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() => {
    if (!currentEmail) return DEFAULT_PROFILE;
    const saved = localStorage.getItem(`bmsce_profile_${currentEmail}`);
    return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : { ...DEFAULT_PROFILE, email: currentEmail };
  });

  const [weeklyTarget, setWeeklyTarget] = useState<string>(() => {
    return localStorage.getItem('bmsce_weekly_target') || '5 problems / week';
  });
  const [xp, setXp] = useState<number>(8640);
  const [streak] = useState<number>(1);
  const [bookmarkedPacks, setBookmarkedPacks] = useState<string[]>(['google-sde-1', 'amazon-sde-intern']);
  const [completedPrepQuestions, setCompletedPrepQuestions] = useState<string[]>(['q-1', 'q-3']);
  const [starredProblems, setStarredProblems] = useState<string[]>(['cie2-dfs-4a-rooms-you-can-reach', 'os26-32-follow-the-fat-chain']);
  const [projects, setProjects] = useState<UserProject[]>([
    {
      id: 'proj-1',
      title: 'Adaptive Campus Shuttle Tracker',
      description: 'Real-time transit ETA prediction and occupancy dashboard for BMSCE commuters.',
      category: 'Full Stack Web',
      batchYear: '2028',
      technologies: 'React, TypeScript, Node.js, PostgreSQL',
      repoUrl: '',
      demoUrl: '',
      docsUrl: '',
      semester: 'Semester 4',
      createdAt: '2026-11-12',
    },
  ]);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const [integrity, setIntegrity] = useState<IntegrityState>(() => {
    if (!currentEmail) return DEFAULT_INTEGRITY;
    const saved = localStorage.getItem(`bmsce_integrity_${currentEmail}`);
    return saved ? JSON.parse(saved) : DEFAULT_INTEGRITY;
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.colorScheme = 'light';
    }
    localStorage.setItem('bmsce_theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '?' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName || '')
      ) {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setShortcutsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const notify = (title: string, description?: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));
  const toggleTheme = () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark'));
  const setTheme = (t: 'dark' | 'light') => setThemeState(t);

  const loadUserSession = (acc: RegisteredAccount) => {
    setCurrentEmail(acc.email);
    localStorage.setItem('bmsce_session_email', acc.email);
    const savedProfile = localStorage.getItem(`bmsce_profile_${acc.email}`);
    const parts = acc.name.trim().split(/\s+/);
    const nextProfile: UserProfile = savedProfile
      ? { ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) }
      : {
          ...DEFAULT_PROFILE,
          firstName: parts[0] || acc.name,
          lastName: parts.slice(1).join(' '),
          displayName: acc.name,
          email: acc.email,
          usn: acc.usn,
          department: acc.department,
          role: acc.role,
        };
    setProfile(nextProfile);
    localStorage.setItem(`bmsce_profile_${acc.email}`, JSON.stringify(nextProfile));

    const savedIntegrity = localStorage.getItem(`bmsce_integrity_${acc.email}`);
    setIntegrity(savedIntegrity ? JSON.parse(savedIntegrity) : DEFAULT_INTEGRITY);
  };

  const login = (emailRaw: string, _password?: string) => {
    const email = emailRaw.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    let existing = accounts.find((a) => a.email.toLowerCase() === email);
    if (!existing) {
      const localPart = email.split('@')[0] || 'Student';
      const derivedName = localPart
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      existing = {
        id: `usr-${Date.now()}`,
        name: derivedName,
        email,
        passwordHash: '',
        usn: '1BM24CS000',
        department: 'Computer Science and Engineering',
        role: 'Student',
      };
      const nextAccounts = [...accounts, existing];
      setAccounts(nextAccounts);
      localStorage.setItem('bmsce_accounts_v2', JSON.stringify(nextAccounts));
    }
    loadUserSession(existing);
    notify('Signed in', `Welcome, ${existing.name}`);
    return { ok: true };
  };

  const register = (
    nameRaw: string,
    emailRaw: string,
    password: string,
    usn = '1BM24CS000',
    department = 'Computer Science and Engineering'
  ) => {
    const name = nameRaw.trim();
    const email = emailRaw.trim().toLowerCase();
    if (name.length < 2) return { ok: false, error: 'Please enter your full name.' };
    if (!email.includes('@')) return { ok: false, error: 'Please enter a valid email address.' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    if (accounts.some((a) => a.email.toLowerCase() === email)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }

    const newAcc: RegisteredAccount = {
      id: `usr-${Date.now()}`,
      name,
      email,
      passwordHash: simpleHash(password),
      usn: usn.trim() || '1BM24CS000',
      department,
      role: 'Student',
    };
    const nextAccounts = [...accounts, newAcc];
    setAccounts(nextAccounts);
    localStorage.setItem('bmsce_accounts_v2', JSON.stringify(nextAccounts));
    loadUserSession(newAcc);
    notify('Account created', `Welcome to BMSCE LMS, ${name}!`);
    return { ok: true };
  };

  const logout = () => {
    setCurrentEmail('');
    localStorage.removeItem('bmsce_session_email');
    setProfile(DEFAULT_PROFILE);
    notify('Signed out', 'You have been logged out of BMSCE LMS', 'info');
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      if (currentEmail) {
        localStorage.setItem(`bmsce_profile_${currentEmail}`, JSON.stringify(next));
      }
      return next;
    });
    notify('Profile updated', 'Your changes have been saved.');
  };

  const handleSetWeeklyTarget = (v: string) => {
    setWeeklyTarget(v);
    localStorage.setItem('bmsce_weekly_target', v);
    notify('Weekly goal updated', v);
  };

  const addXp = (amount: number) => setXp((prev) => prev + amount);

  const toggleBookmarkPack = (id: string) => {
    setBookmarkedPacks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const togglePrepQuestion = (id: string) => {
    setCompletedPrepQuestions((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleStarProblem = (slug: string) => {
    setStarredProblems((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]));
  };

  const addProject = (p: Omit<UserProject, 'id' | 'createdAt'>) => {
    const newProj: UserProject = {
      ...p,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProjects((prev) => [newProj, ...prev]);
    notify('Project created', `${p.title} added to My Projects.`);
  };

  const markAllNotificationsRead = () => {
    setNotificationsRead(true);
    notify('Notifications', 'All notifications marked as read.');
  };

  const recordIntegrityEvent = (type: 'tab' | 'blur' | 'paste' | 'fullscreen', label: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setIntegrity((prev) => {
      const next: IntegrityState = {
        tabSwitches: prev.tabSwitches + (type === 'tab' ? 1 : 0),
        windowBlurs: prev.windowBlurs + (type === 'blur' ? 1 : 0),
        pasteAttempts: prev.pasteAttempts + (type === 'paste' ? 1 : 0),
        fullscreenExits: prev.fullscreenExits + (type === 'fullscreen' ? 1 : 0),
        events: [{ label, time, detail: 'Recorded' }, ...prev.events].slice(0, 30),
      };
      if (currentEmail) {
        localStorage.setItem(`bmsce_integrity_${currentEmail}`, JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        isAuthenticated,
        login,
        register,
        logout,
        sidebarCollapsed,
        setSidebarCollapsed,
        searchOpen,
        setSearchOpen,
        shortcutsOpen,
        setShortcutsOpen,
        profile,
        updateProfile,
        weeklyTarget,
        setWeeklyTarget: handleSetWeeklyTarget,
        xp,
        addXp,
        streak,
        bookmarkedPacks,
        toggleBookmarkPack,
        completedPrepQuestions,
        togglePrepQuestion,
        starredProblems,
        toggleStarProblem,
        projects,
        addProject,
        notificationsRead,
        markAllNotificationsRead,
        integrity,
        recordIntegrityEvent,
        toasts,
        notify,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
