import React, { useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Compass,
  Cpu,
  FileCode2,
  FileText,
  Flame,
  FolderGit2,
  GraduationCap,
  HelpCircle,
  KeyRound,
  Keyboard,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Moon,
  Network,
  PlusCircle,
  Radio,
  Rocket,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Sun,
  Target,
  Terminal,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOTIFICATIONS } from '../data/mockData';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'academic',
    label: 'Academic',
    items: [
      { label: 'My courses', to: '/courses', icon: BookOpen },
      { label: 'Join course', to: '/join', icon: PlusCircle },
      { label: 'Assignments', to: '/assignments', icon: FileText },
      { label: 'Quizzes', to: '/quizzes', icon: ClipboardCheck },
      { label: 'Join session', to: '/sessions/join', icon: Radio },
    ],
  },
  {
    id: 'competitive',
    label: 'Competitive',
    items: [
      { label: 'Assigned problems', to: '/problems', icon: Terminal },
      { label: 'Contests', to: '/contests', icon: Trophy },
      { label: 'My submissions', to: '/my-submissions', icon: FileCode2 },
      { label: 'Leaderboard', to: '/leaderboard', icon: Award },
      { label: 'Skill analytics', to: '/analytics', icon: BarChart3 },
      { label: 'Coding analytics', to: '/analytics/coding', icon: Activity },
      { label: 'AI interviews', to: '/interviews', icon: MessageSquare },
    ],
  },
  {
    id: 'career',
    label: 'Career & placement',
    items: [
      { label: 'My PRS', to: '/my-prs', icon: Target },
      { label: 'Competency graph', to: '/placement/me/competency', icon: Network },
      { label: 'Career Studio', to: '/career-studio', icon: Compass },
      { label: 'Psychometric profile', to: '/placement/me/psychometric', icon: Sparkles },
      { label: 'Aptitude profile', to: '/placement/me/aptitude', icon: GraduationCap },
      { label: 'My projects', to: '/my-prs/projects', icon: FolderGit2 },
      { label: 'Company prep', to: '/placement/company-prep', icon: Building2 },
      { label: 'Project Collaboratory', to: '/placement/collaboratory', icon: Users },
    ],
  },
  {
    id: 'readiness',
    label: 'Readiness arena',
    items: [
      { label: 'Industry readiness', to: '/placement/me/irs', icon: Rocket },
      { label: 'Verification Lab', to: '/placement/me/irs/verification', icon: ShieldAlert },
      { label: 'Coding Arena', to: '/placement/me/irs/arena', icon: Code2 },
      { label: 'App Arena', to: '/placement/me/irs/app-arena', icon: Layers },
      { label: 'Spec Studio', to: '/placement/me/irs/spec', icon: FileText },
      { label: 'Design Round', to: '/placement/me/irs/design', icon: Cpu },
      { label: 'Security & AI', to: '/placement/me/irs/security', icon: KeyRound },
    ],
  },
];

export const ALL_COMMAND_PAGES = [
  { label: 'Dashboard', to: '/dashboard', section: 'Core' },
  ...NAV_GROUPS.flatMap((g) => g.items.map((item) => ({ ...item, section: g.label }))),
  { label: 'My profile', to: '/profile', section: 'Account' },
  { label: 'Notifications', to: '/notifications', section: 'Account' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    theme,
    toggleTheme,
    sidebarCollapsed,
    setSidebarCollapsed,
    searchOpen,
    setSearchOpen,
    shortcutsOpen,
    setShortcutsOpen,
    profile,
    xp,
    streak,
    logout,
    notificationsRead,
    toasts,
    dismissToast,
  } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    academic: true,
    competitive: true,
    career: true,
    readiness: true,
  });
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [showAllCollapsed, setShowAllCollapsed] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return ALL_COMMAND_PAGES;
    return ALL_COMMAND_PAGES.filter(
      (p) => p.label.toLowerCase().includes(q) || p.section.toLowerCase().includes(q)
    );
  }, [cmdQuery]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const unreadCount = notificationsRead ? 0 : NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Left Sidebar */}
      <aside
        className={`relative shrink-0 border-r border-border bg-card/60 backdrop-blur-sm transition-all duration-200 flex flex-col ${
          sidebarCollapsed ? 'w-[64px]' : 'w-[256px]'
        }`}
      >
        {/* Brand Header */}
        <div className="h-[60px] px-4 flex items-center justify-between border-b border-border">
          <Link to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center shrink-0 font-mono font-bold text-sm shadow-sm">
              &lt;/&gt;
            </div>
            {!sidebarCollapsed && (
              <span className="font-display font-semibold text-base tracking-tight whitespace-nowrap">
                BMSCE LMS
              </span>
            )}
          </Link>
        </div>

        {/* Collapse/Expand floating toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="absolute -right-3 top-[46px] z-20 w-6 h-6 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground flex items-center justify-center shadow-sm"
        >
          {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        {/* Nav Scroll Area */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/70'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>Dashboard</span>}
          </NavLink>

          {!sidebarCollapsed ? (
            NAV_GROUPS.map((group) => {
              const isOpen = openGroups[group.id];
              return (
                <div key={group.id} className="pt-1">
                  <button
                    onClick={() => toggleGroup(group.id)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isOpen ? '' : '-rotate-90'}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-1 space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active =
                          location.pathname === item.to ||
                          (item.to !== '/courses' &&
                            item.to !== '/placement/me/irs' &&
                            location.pathname.startsWith(item.to + '/'));
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                              active
                                ? 'bg-primary/15 text-primary font-medium'
                                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="space-y-1 pt-2">
              {(showAllCollapsed
                ? NAV_GROUPS.flatMap((g) => g.items)
                : NAV_GROUPS.flatMap((g) => g.items).slice(0, 8)
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    title={item.label}
                    className={`flex items-center justify-center p-2 rounded-md transition-colors ${
                      location.pathname === item.to
                        ? 'bg-primary/15 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                );
              })}
              {!showAllCollapsed && (
                <button
                  onClick={() => setShowAllCollapsed(true)}
                  title="Show 19 more navigation items"
                  className="w-full flex items-center justify-center p-2 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                >
                  +19
                </button>
              )}
            </div>
          )}
        </nav>

        {/* Footer My Profile */}
        <div className="p-2.5 border-t border-border">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-primary/15 text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
              }`
            }
          >
            <User className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>My profile</span>}
          </NavLink>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="h-[60px] shrink-0 border-b border-border bg-card/40 backdrop-blur-sm px-4 lg:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          {/* Global Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center justify-between gap-3 px-3 py-1.5 min-w-0 flex-1 max-w-xs sm:max-w-sm rounded-md border border-border bg-secondary/50 hover:bg-secondary text-sm text-muted-foreground transition-colors"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-4 h-4 shrink-0" />
              <span className="truncate">Search courses, problems, pages</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono rounded bg-background border border-border text-muted-foreground">
              Ctrl K
            </kbd>
          </button>

          {/* Right Pills & Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning/10 border border-warning/25 text-warning text-xs font-medium">
              <Flame className="w-3.5 h-3.5 fill-warning/30" />
              <span>{streak}-day streak</span>
            </div>

            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium">
              <Star className="w-3.5 h-3.5 fill-primary/30" />
              <span>{xp.toLocaleString()} XP</span>
            </div>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
              className="p-2 rounded-md border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setAccountOpen(false);
                }}
                aria-label="Notifications"
                className="relative p-2 rounded-md border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg border border-border bg-popover text-popover-foreground shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                    <span className="font-semibold text-sm">Notifications</span>
                    <span className="text-xs text-muted-foreground">Showing 3 of 3</span>
                  </div>
                  <div className="divide-y divide-border max-h-72 overflow-y-auto">
                    {NOTIFICATIONS.map((n) => (
                      <Link
                        key={n.id}
                        to={n.href}
                        onClick={() => setNotifOpen(false)}
                        className="block px-4 py-3 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="text-sm font-medium leading-snug">{n.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{n.date}</div>
                      </Link>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 border-t border-border bg-secondary/30 text-center">
                    <Link
                      to="/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      View all notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Account Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setAccountOpen((v) => !v);
                  setNotifOpen(false);
                }}
                aria-label="Account menu"
                className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 text-primary font-semibold text-xs flex items-center justify-center hover:bg-primary/30 transition-colors"
              >
                SA
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-lg border border-border bg-popover text-popover-foreground shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-border">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{profile.displayName}</span>
                      <span className="px-2 py-0.5 text-[11px] rounded-full bg-primary/15 text-primary font-medium">
                        {profile.role}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground truncate mt-0.5">{profile.email}</div>
                  </div>
                  <div className="p-1.5 space-y-0.5">
                    <Link
                      to="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-secondary/60"
                    >
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>Profile & settings</span>
                    </Link>
                    <button
                      onClick={() => {
                        setAccountOpen(false);
                        setShortcutsOpen(true);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm hover:bg-secondary/60"
                    >
                      <span className="flex items-center gap-2.5">
                        <Keyboard className="w-4 h-4 text-muted-foreground" />
                        <span>Keyboard shortcuts</span>
                      </span>
                      <kbd className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-secondary border border-border">
                        ?
                      </kbd>
                    </button>
                    <button
                      onClick={() => {
                        setAccountOpen(false);
                        logout();
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>

      {/* Ctrl+K Search Command Palette */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to any page, course, or lab..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button onClick={() => setSearchOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredCommands.map((item) => (
                <button
                  key={item.to}
                  onClick={() => {
                    navigate(item.to);
                    setSearchOpen(false);
                    setCmdQuery('');
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm hover:bg-secondary/70 text-left"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.section}</span>
                </button>
              ))}
              {filteredCommands.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">No matching pages found.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Modal */}
      {shortcutsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={() => setShortcutsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg border border-border bg-popover p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-lg flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Keyboard shortcuts
              </h2>
              <button onClick={() => setShortcutsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              {[
                { key: 'Ctrl K', desc: 'Open global search & quick jump' },
                { key: '?', desc: 'Show keyboard shortcuts' },
                { key: 'Esc', desc: 'Close dialog, menu, or search palette' },
                { key: 'Esc', desc: 'Leave focus mode on a lesson page' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between py-1.5 border-b border-border/60 last:border-0">
                  <span className="text-muted-foreground">{s.desc}</span>
                  <kbd className="px-2 py-0.5 rounded bg-secondary border border-border font-mono text-xs">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast Region */}
      <div className="fixed bottom-14 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto rounded-lg border border-border bg-popover px-4 py-3 shadow-lg flex items-start justify-between gap-3"
          >
            <div>
              <div className="text-sm font-semibold">{t.title}</div>
              {t.description && <div className="text-xs text-muted-foreground mt-0.5">{t.description}</div>}
            </div>
            <button onClick={() => dismissToast(t.id)} className="text-muted-foreground hover:text-foreground">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
