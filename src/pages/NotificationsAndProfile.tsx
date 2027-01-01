import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Award, Bell, Check, Eye, EyeOff, Lock, Shield, Sliders, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOTIFICATIONS } from '../data/mockData';

export function NotificationsPage() {
  const { notificationsRead, markAllNotificationsRead } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const items = NOTIFICATIONS.filter((n) => (filter === 'unread' ? !n.read && !notificationsRead : true));

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="text-xs text-muted-foreground">
        <Link to="/dashboard" className="hover:text-foreground">
          Dashboard
        </Link>{' '}
        / Notifications
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-semibold">Notifications</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
              filter === 'all' ? 'bg-primary text-primary-foreground border-primary' : 'border-border bg-card'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
              filter === 'unread' ? 'bg-primary text-primary-foreground border-primary' : 'border-border bg-card'
            }`}
          >
            Unread
          </button>
          <button
            onClick={markAllNotificationsRead}
            className="px-3 py-1.5 rounded-md border border-border bg-secondary/50 hover:bg-secondary text-xs font-medium inline-flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            Mark all as read
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card divide-y divide-border">
        {items.map((n) => (
          <Link key={n.id} to={n.href} className="block p-4 hover:bg-secondary/30 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium flex items-center gap-2">
                  <Bell className="w-4 h-4 text-primary shrink-0" />
                  {n.title}
                </div>
                <p className="text-xs text-muted-foreground mt-1 ml-6">{n.description}</p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{n.date}</span>
            </div>
          </Link>
        ))}
        {items.length === 0 && (
          <div className="p-10 text-center text-sm text-muted-foreground">No unread notifications.</div>
        )}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { profile, updateProfile, setTheme, notify } = useApp();
  const location = useLocation();
  const initialTab = location.hash === '#badges' ? 'badges' : 'general';
  const [tab, setTab] = useState<'general' | 'badges' | 'professional' | 'preferences' | 'privacy'>(initialTab);
  const [form, setForm] = useState(profile);
  const [showPw, setShowPw] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: User },
    { id: 'badges', label: 'Badges', icon: Award },
    { id: 'professional', label: 'Professional', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Sliders },
    { id: 'privacy', label: 'Privacy', icon: Lock },
  ] as const;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-semibold">My profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account details, badges, editor preferences, and privacy.</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-2" role="tablist">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-md text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                tab === t.id ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'general' && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">First name</label>
              <input
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Last name</label>
              <input
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Display name</label>
              <input
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Email</label>
              <input
                value={form.email}
                disabled
                className="w-full px-3 py-2 rounded-md border border-border bg-secondary/50 text-sm text-muted-foreground"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
            />
          </div>
          <button
            onClick={() => updateProfile(form)}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
          >
            Save changes
          </button>
        </div>
      )}

      {tab === 'badges' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total', value: 3 },
              { label: 'Legendary', value: 0 },
              { label: 'Epic', value: 0 },
              { label: 'Rare', value: 1 },
            ].map((k) => (
              <div key={k.label} className="p-4 rounded-lg border border-border bg-card">
                <div className="text-xs text-muted-foreground">{k.label}</div>
                <div className="text-2xl font-semibold mt-1">{k.value}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'Skill Specialist', tier: 'Rare', date: 'Dec 19, 2026', desc: 'Achieved 85%+ mastery in 13+ competencies.' },
              { title: 'Skill Apprentice', tier: 'Uncommon', date: 'Nov 28, 2026', desc: 'Solved 25 verified coding problems.' },
              { title: 'Skill Explorer', tier: 'Common', date: 'Oct 14, 2026', desc: 'Completed initial PRS & diagnostic baseline.' },
            ].map((b) => (
              <div key={b.title} className="p-5 rounded-lg border border-border bg-card">
                <Award className="w-6 h-6 text-primary mb-2" />
                <div className="font-semibold text-sm">{b.title}</div>
                <div className="text-xs text-primary mt-0.5">{b.tier} · Earned {b.date}</div>
                <p className="text-xs text-muted-foreground mt-2">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'professional' && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Institution</label>
              <input
                value={form.institution}
                onChange={(e) => setForm({ ...form, institution: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              >
                <option>Computer Science and Engineering</option>
                <option>Information Science and Engineering</option>
                <option>Artificial Intelligence & Machine Learning</option>
                <option>Electronics & Communication</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">USN (University Serial Number) · Verified</label>
            <input
              value={form.usn}
              disabled
              className="w-full px-3 py-2 rounded-md border border-border bg-secondary/50 text-sm text-muted-foreground"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">GitHub</label>
              <input
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">LinkedIn</label>
              <input
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Personal website</label>
              <input
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="https://"
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
              />
            </div>
          </div>
          <button
            onClick={() => updateProfile(form)}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
          >
            Save changes
          </button>
        </div>
      )}

      {tab === 'preferences' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-6 space-y-4">
            <h2 className="font-semibold text-sm">Code editor & appearance settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Timezone</label>
                <select
                  value={form.timezone}
                  onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option>Asia/Kolkata (IST)</option>
                  <option>UTC</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">App theme</label>
                <select
                  value={form.appTheme}
                  onChange={(e) => {
                    const v = e.target.value as 'dark' | 'light' | 'system';
                    setForm({ ...form, appTheme: v });
                    if (v === 'light' || v === 'dark') setTheme(v);
                  }}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option value="dark">Dark (VS Code)</option>
                  <option value="light">Light</option>
                  <option value="system">System default</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Editor theme</label>
                <select
                  value={form.editorTheme}
                  onChange={(e) => setForm({ ...form, editorTheme: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option>Dark (VS Code)</option>
                  <option>Monokai</option>
                  <option>GitHub Light</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Font size</label>
                <select
                  value={form.fontSize}
                  onChange={(e) => setForm({ ...form, fontSize: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option>13px</option>
                  <option>14px</option>
                  <option>16px</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => updateProfile(form)}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
            >
              Save changes
            </button>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 space-y-3">
            <h2 className="font-semibold text-sm">Notifications matrix</h2>
            {[
              { label: 'Assignment & CIE deadline reminders', locked: true },
              { label: 'Contest start & leaderboard updates', locked: false },
              { label: 'PRS & Readiness Lab feedback', locked: false },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2 border-b border-border/60 last:border-0 text-sm">
                <span>{row.label}</span>
                <span className="text-xs text-muted-foreground">
                  {row.locked ? 'Required (Locked)' : 'Email + In-App'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'privacy' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-6 space-y-4">
            <label className="flex items-center justify-between text-sm cursor-pointer">
              <span>Public profile</span>
              <input
                type="checkbox"
                checked={form.publicProfile}
                onChange={(e) => setForm({ ...form, publicProfile: e.target.checked })}
                className="accent-primary w-4 h-4"
              />
            </label>
            <label className="flex items-center justify-between text-sm cursor-pointer">
              <span>Show on leaderboard</span>
              <input
                type="checkbox"
                checked={form.showOnLeaderboard}
                onChange={(e) => setForm({ ...form, showOnLeaderboard: e.target.checked })}
                className="accent-primary w-4 h-4"
              />
            </label>
            <button
              onClick={() => updateProfile(form)}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
            >
              Save changes
            </button>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm">Change password</h2>
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="text-xs text-primary inline-flex items-center gap-1"
              >
                {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showPw ? 'Hide passwords' : 'Show passwords'}
              </button>
            </div>
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="Current password"
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
            />
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="New password (min 8 chars)"
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
            />
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="Confirm new password"
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
            />
            <button
              onClick={() => notify('Password updated', 'Your password has been changed.')}
              className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 text-sm font-medium"
            >
              Update password
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
