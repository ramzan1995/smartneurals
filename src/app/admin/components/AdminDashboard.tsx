'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import AdminBlogManager from './AdminBlogManager';
import AdminJobsManager from './AdminJobsManager';
import AdminCaseStudiesManager from './AdminCaseStudiesManager';
import AdminTeamManager from './AdminTeamManager';
import AdminInquiries from './AdminInquiries';
import AdminNewsletterManager from './AdminNewsletterManager';
import AdminEnrollmentsManager from './AdminEnrollmentsManager';
import AdminCommentsManager from './AdminCommentsManager';
import AdminUsersManager from './AdminUsersManager';
import { createClient } from '@/lib/supabase/client';
import { AdminRBACProvider, useAdminRBAC, AdminModule } from '@/contexts/AdminRBACContext';

type AdminTab = 'dashboard' | 'blog' | 'jobs' | 'cases' | 'team' | 'inquiries' | 'newsletter' | 'enrollments' | 'comments' | 'admin_users';

const ALL_NAV_ITEMS: { id: AdminTab; label: string; icon: string; module: AdminModule }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'HomeIcon', module: 'dashboard' },
  { id: 'blog', label: 'Blog Posts', icon: 'DocumentTextIcon', module: 'blog' },
  { id: 'jobs', label: 'Job Listings', icon: 'BriefcaseIcon', module: 'jobs' },
  { id: 'cases', label: 'Case Studies', icon: 'FolderOpenIcon', module: 'cases' },
  { id: 'team', label: 'Team Members', icon: 'UserGroupIcon', module: 'team' },
  { id: 'inquiries', label: 'Inquiries', icon: 'EnvelopeIcon', module: 'inquiries' },
  { id: 'newsletter', label: 'Newsletter', icon: 'MegaphoneIcon', module: 'newsletter' },
  { id: 'enrollments', label: 'Enrollments', icon: 'AcademicCapIcon', module: 'enrollments' },
  { id: 'comments', label: 'Comments', icon: 'ChatBubbleLeftRightIcon', module: 'comments' },
  { id: 'admin_users', label: 'Admin Users', icon: 'ShieldCheckIcon', module: 'admin_users' },
];

interface DashMetrics {
  totalSubscribers: number;
  pendingInquiries: number;
  pendingApplications: number;
  pendingEnrollments: number;
  publishedBlogs: number;
  publishedCaseStudies: number;
  recentInquiries: { id: string; name: string; company: string; service: string; created_at: string }[];
  recentEnrollments: { id: string; name: string; program: string; created_at: string }[];
  recentApplications: { id: string; name: string; position: string; created_at: string }[];
}

interface ActivityItem {
  id: string;
  type: 'application' | 'inquiry' | 'comment';
  label: string;
  sub: string;
  time: string;
  isNew: boolean;
}

interface UnreadCounts {
  applications: number;
  inquiries: number;
  comments: number;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

const VITALS_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
  INP: { good: 200, poor: 500 },
};

type VitalName = keyof typeof VITALS_THRESHOLDS;

interface VitalEntry {
  name: VitalName;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

function getVitalRating(name: VitalName, value: number): 'good' | 'needs-improvement' | 'poor' {
  const t = VITALS_THRESHOLDS[name];
  if (!t) return 'good';
  if (value <= t.good) return 'good';
  if (value <= t.poor) return 'needs-improvement';
  return 'poor';
}

function formatVitalValue(name: VitalName, value: number): string {
  if (name === 'CLS') return value.toFixed(3);
  if (value >= 1000) return `${(value / 1000).toFixed(2)}s`;
  return `${Math.round(value)}ms`;
}

const ratingColor: Record<string, string> = {
  good: 'text-green-400',
  'needs-improvement': 'text-amber-400',
  poor: 'text-red-400',
};

const ratingBg: Record<string, string> = {
  good: 'bg-green-400/10 border-green-400/30',
  'needs-improvement': 'bg-amber-400/10 border-amber-400/30',
  poor: 'bg-red-400/10 border-red-400/30',
};

// ─── Inner dashboard (uses RBAC context) ──────────────────────────────────────
function AdminDashboardInner() {
  const { adminUser, canAccess, isSuperAdmin, loadAdminUser, clearAdminUser, loading: rbacLoading } = useAdminRBAC();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [metrics, setMetrics] = useState<DashMetrics | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(false);
  const [realtimeConnected, setRealtimeConnected] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStatus, setForgotStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [forgotError, setForgotError] = useState('');
  const [accessDeniedTab, setAccessDeniedTab] = useState<AdminTab | null>(null);

  // Real-time activity feed state
  const [activityFeed, setActivityFeed] = useState<ActivityItem[]>([]);
  const [unreadCounts, setUnreadCounts] = useState<UnreadCounts>({ applications: 0, inquiries: 0, comments: 0 });
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set());
  const seenIdsRef = useRef<Set<string>>(new Set());

  // Core Web Vitals state
  const [vitals, setVitals] = useState<VitalEntry[]>([]);

  // Collect web vitals from window
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const { name, value } = e.detail as { name: VitalName; value: number };
      const rating = getVitalRating(name, value);
      setVitals((prev) => {
        const filtered = prev.filter((v) => v.name !== name);
        return [...filtered, { name, value, rating }];
      });
    };
    window.addEventListener('web-vital', handler as EventListener);
    return () => window.removeEventListener('web-vital', handler as EventListener);
  }, []);

  // Filter nav items by permissions
  const navItems = ALL_NAV_ITEMS.filter((item) => canAccess(item.module));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginForm.email,
        password: loginForm.password,
      });
      if (error) throw error;

      const userEmail = data.user?.email ?? loginForm.email;
      await loadAdminUser(userEmail);

      // Check if this email is in admin_users
      const { data: adminCheck } = await supabase
        .from('admin_users')
        .select('id, is_active')
        .eq('email', userEmail)
        .eq('is_active', true)
        .single();

      if (!adminCheck) {
        await supabase.auth.signOut();
        setLoginError('Access denied. This account does not have admin privileges.');
        setLoginLoading(false);
        return;
      }

      setLoggedIn(true);
    } catch (err: any) {
      setLoginError(err?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotStatus('loading');
    setForgotError('');
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/admin`,
      });
      if (error) throw error;
      setForgotStatus('sent');
    } catch (err: any) {
      setForgotError(err?.message || 'Failed to send reset email. Please try again.');
      setForgotStatus('error');
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearAdminUser();
    setLoggedIn(false);
    setActiveTab('dashboard');
  };

  const handleTabChange = (tab: AdminTab) => {
    const item = ALL_NAV_ITEMS.find((n) => n.id === tab);
    if (item && !canAccess(item.module)) {
      setAccessDeniedTab(tab);
      return;
    }
    setAccessDeniedTab(null);
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  const fetchMetrics = useCallback(async () => {
    const supabase = createClient();
    try {
      const [
        subscribersResult,
        inquiriesResult,
        applicationsResult,
        enrollmentsResult,
        blogsResult,
        caseStudiesResult,
        recentInquiriesResult,
        recentEnrollmentsResult,
        recentApplicationsResult,
      ] = await Promise.all([
        supabase.from('newsletter_subscribers').select('*', { count: 'exact', head: true }),
        supabase.from('contact_inquiries').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('job_applications').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('training_enrollments').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('case_studies').select('*', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('contact_inquiries').select('id, name, company, service, created_at').order('created_at', { ascending: false }).limit(4),
        supabase.from('training_enrollments').select('id, name, program, created_at').order('created_at', { ascending: false }).limit(3),
        supabase.from('job_applications').select('id, name, position, created_at').order('created_at', { ascending: false }).limit(3),
      ]);

      setMetrics({
        totalSubscribers: subscribersResult.count ?? 0,
        pendingInquiries: inquiriesResult.count ?? 0,
        pendingApplications: applicationsResult.count ?? 0,
        pendingEnrollments: enrollmentsResult.count ?? 0,
        publishedBlogs: blogsResult.count ?? 0,
        publishedCaseStudies: caseStudiesResult.count ?? 0,
        recentInquiries: (recentInquiriesResult.data ?? []) as DashMetrics['recentInquiries'],
        recentEnrollments: (recentEnrollmentsResult.data ?? []) as DashMetrics['recentEnrollments'],
        recentApplications: (recentApplicationsResult.data ?? []) as DashMetrics['recentApplications'],
      });
    } catch {
      // silently fail
    }
  }, []);

  const fetchActivityFeed = useCallback(async () => {
    const supabase = createClient();
    try {
      const [appsRes, inquiriesRes, commentsRes] = await Promise.all([
        supabase.from('job_applications').select('id, name, position, created_at').order('created_at', { ascending: false }).limit(5),
        supabase.from('contact_inquiries').select('id, name, company, service, created_at').order('created_at', { ascending: false }).limit(5),
        supabase.from('blog_comments').select('id, author_name, content, created_at').order('created_at', { ascending: false }).limit(5),
      ]);

      const now = Date.now();
      const newThreshold = 24 * 60 * 60 * 1000;

      const items: ActivityItem[] = [
        ...(appsRes.data ?? []).map((r: any) => ({
          id: `app-${r.id}`,
          type: 'application' as const,
          label: r.name,
          sub: r.position ?? 'Job Application',
          time: r.created_at,
          isNew: now - new Date(r.created_at).getTime() < newThreshold,
        })),
        ...(inquiriesRes.data ?? []).map((r: any) => ({
          id: `inq-${r.id}`,
          type: 'inquiry' as const,
          label: r.name,
          sub: `${r.company ?? '—'} · ${r.service ?? '—'}`,
          time: r.created_at,
          isNew: now - new Date(r.created_at).getTime() < newThreshold,
        })),
        ...(commentsRes.data ?? []).map((r: any) => ({
          id: `cmt-${r.id}`,
          type: 'comment' as const,
          label: r.author_name ?? 'Anonymous',
          sub: (r.content ?? '').slice(0, 60) + ((r.content ?? '').length > 60 ? '…' : ''),
          time: r.created_at,
          isNew: now - new Date(r.created_at).getTime() < newThreshold,
        })),
      ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 10);

      setActivityFeed(items);

      const currentSeen = seenIdsRef.current;
      const newApps = items.filter((i) => i.type === 'application' && !currentSeen.has(i.id)).length;
      const newInqs = items.filter((i) => i.type === 'inquiry' && !currentSeen.has(i.id)).length;
      const newCmts = items.filter((i) => i.type === 'comment' && !currentSeen.has(i.id)).length;
      setUnreadCounts({ applications: newApps, inquiries: newInqs, comments: newCmts });
    } catch {
      // silently fail
    }
  }, []);

  const markAllRead = useCallback(() => {
    const allIds = new Set(activityFeed.map((i) => i.id));
    seenIdsRef.current = allIds;
    setSeenIds(allIds);
    setUnreadCounts({ applications: 0, inquiries: 0, comments: 0 });
  }, [activityFeed]);

  useEffect(() => {
    if (!loggedIn) return;
    setMetricsLoading(true);
    Promise.all([fetchMetrics(), fetchActivityFeed()]).finally(() => setMetricsLoading(false));
  }, [loggedIn, fetchMetrics, fetchActivityFeed]);

  useEffect(() => {
    if (!loggedIn) return;
    const supabase = createClient();

    const channel = supabase
      .channel('admin-dashboard-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contact_inquiries' }, () => { fetchMetrics(); fetchActivityFeed(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'job_applications' }, () => { fetchMetrics(); fetchActivityFeed(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'training_enrollments' }, () => { fetchMetrics(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'newsletter_subscribers' }, () => { fetchMetrics(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'blog_comments' }, () => { fetchActivityFeed(); })
      .subscribe((status) => {
        setRealtimeConnected(status === 'SUBSCRIBED');
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loggedIn, fetchMetrics, fetchActivityFeed]);

  // ── FORGOT PASSWORD SCREEN ──────────────────────────────────
  if (!loggedIn && showForgotPassword) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-primary/30 mx-auto mb-4 glow-cyan">
              <AppImage src="/assets/images/SNS_LOGO-03-1777070345592.jpg" alt="Smart Neural Solutions logo" width={64} height={64} className="w-full h-full object-cover" priority />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground">Reset Password</h1>
            <p className="text-xs text-muted-foreground font-mono mt-1">Smart Neural Solutions LLP</p>
          </div>
          <div className="glass-dark rounded-2xl p-8 border border-border space-y-4">
            {forgotStatus === 'sent' ? (
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto">
                  <Icon name="EnvelopeIcon" className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-foreground font-mono">Password reset email sent!</p>
                <p className="text-xs text-muted-foreground font-mono">Check your inbox at <span className="text-primary">{forgotEmail}</span> and follow the link to reset your password.</p>
                <button
                  onClick={() => { setShowForgotPassword(false); setForgotStatus('idle'); setForgotEmail(''); }}
                  className="w-full py-3 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <p className="text-xs text-muted-foreground font-mono">Enter your admin email address and we&apos;ll send you a link to reset your password.</p>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                    placeholder="admin@sneurals.com"
                  />
                </div>
                {forgotStatus === 'error' && <p className="text-xs text-red-400 font-mono">{forgotError}</p>}
                <button
                  type="submit"
                  disabled={forgotStatus === 'loading'}
                  className="w-full py-3 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {forgotStatus === 'loading' ? 'Sending…' : 'Send Reset Link'}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForgotPassword(false); setForgotStatus('idle'); setForgotError(''); }}
                  className="w-full py-2 text-xs text-muted-foreground font-mono hover:text-foreground transition-colors"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── LOGIN SCREEN ────────────────────────────────────────────
  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-primary/30 mx-auto mb-4 glow-cyan">
              <AppImage src="/assets/images/SNS_LOGO-03-1777070345592.jpg" alt="Smart Neural Solutions logo" width={64} height={64} className="w-full h-full object-cover" priority />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground">Admin Panel</h1>
            <p className="text-xs text-muted-foreground font-mono mt-1">Smart Neural Solutions LLP</p>
          </div>
          <form onSubmit={handleLogin} className="glass-dark rounded-2xl p-8 border border-border space-y-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Email</label>
              <input type="email" required value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="admin@sneurals.com" />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} required value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-4 py-3 pr-12 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                  placeholder="••••••••" />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} className="w-5 h-5" />
                </button>
              </div>
            </div>
            {loginError && <p className="text-xs text-red-400 font-mono">{loginError}</p>}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => { setShowForgotPassword(true); setForgotEmail(loginForm.email); }}
                className="text-xs text-primary font-mono hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              disabled={loginLoading || rbacLoading}
              className="w-full py-3 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loginLoading || rbacLoading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          <p className="text-center text-xs text-muted-foreground font-mono mt-4">
            <Link href="/homepage" className="text-primary hover:underline">← Back to website</Link>
          </p>
        </div>
      </div>
    );
  }

  const statCards = metrics ? [
    { label: 'Total Subscribers', val: metrics.totalSubscribers.toString(), sub: 'Newsletter list', icon: 'MegaphoneIcon', color: '#00E5FF' },
    { label: 'Pending Inquiries', val: metrics.pendingInquiries.toString(), sub: 'Awaiting response', icon: 'EnvelopeIcon', color: '#00BFFF' },
    { label: 'Pending Applications', val: metrics.pendingApplications.toString(), sub: `+ ${metrics.pendingEnrollments} enrollments`, icon: 'ClipboardDocumentListIcon', color: '#4169E1' },
    { label: 'Published Content', val: (metrics.publishedBlogs + metrics.publishedCaseStudies).toString(), sub: `${metrics.publishedBlogs} posts · ${metrics.publishedCaseStudies} case studies`, icon: 'DocumentTextIcon', color: '#00BFFF' },
  ] : [];

  const allRecent = [
    ...(metrics?.recentInquiries ?? []).map((r) => ({ id: r.id, label: r.name, sub: `${r.company ?? '—'} · ${r.service ?? '—'}`, time: r.created_at, type: 'Inquiry', tab: 'inquiries' as AdminTab })),
    ...(metrics?.recentEnrollments ?? []).map((r) => ({ id: r.id, label: r.name, sub: r.program ?? '—', time: r.created_at, type: 'Enrollment', tab: 'enrollments' as AdminTab })),
    ...(metrics?.recentApplications ?? []).map((r) => ({ id: r.id, label: r.name, sub: r.position ?? '—', time: r.created_at, type: 'Application', tab: 'jobs' as AdminTab })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 6);

  const typeBadgeColor: Record<string, string> = {
    Inquiry: 'bg-cyan-500/10 text-cyan-400',
    Enrollment: 'bg-blue-500/10 text-blue-400',
    Application: 'bg-indigo-500/10 text-indigo-400',
  };

  const activityTypeConfig = {
    application: { label: 'Application', icon: 'BriefcaseIcon', color: 'text-indigo-400', bg: 'bg-indigo-500/10', tab: 'jobs' as AdminTab },
    inquiry: { label: 'Inquiry', icon: 'EnvelopeIcon', color: 'text-cyan-400', bg: 'bg-cyan-500/10', tab: 'inquiries' as AdminTab },
    comment: { label: 'Comment', icon: 'ChatBubbleLeftIcon', color: 'text-blue-400', bg: 'bg-blue-500/10', tab: 'comments' as AdminTab },
  };

  const totalUnread = unreadCounts.applications + unreadCounts.inquiries + unreadCounts.comments;

  const navBadges: Partial<Record<AdminTab, number>> = {
    jobs: unreadCounts.applications,
    inquiries: unreadCounts.inquiries,
    comments: unreadCounts.comments,
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-40 md:z-auto
        ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${sidebarOpen ? 'w-64' : 'w-16'}
        flex-shrink-0 border-r border-border bg-card transition-all duration-300 flex flex-col
      `}>
        <div className="h-16 flex items-center px-4 border-b border-border gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-primary/30 flex-shrink-0">
            <AppImage src="/assets/images/SNS_LOGO-03-1777070345592.jpg" alt="SNS Logo" width={32} height={32} className="w-full h-full object-cover" />
          </div>
          {sidebarOpen && <span className="font-bold text-foreground text-sm truncate">SNS Admin</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 hidden md:block">
            <Icon name={sidebarOpen ? 'ChevronLeftIcon' : 'ChevronRightIcon'} size={16} />
          </button>
          <button onClick={() => setMobileSidebarOpen(false)} className="ml-auto text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 md:hidden">
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>

        {/* Role badge */}
        {sidebarOpen && adminUser?.role && (
          <div className="px-4 py-2 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground">Role: </span>
            <span className="text-[10px] font-mono text-primary font-bold">{adminUser.role.display_name}</span>
          </div>
        )}

        <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === item.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
            >
              <div className="relative flex-shrink-0">
                <Icon name={item.icon as 'HomeIcon'} size={18} />
                {navBadges[item.id] ? (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center leading-none">
                    {navBadges[item.id]! > 9 ? '9+' : navBadges[item.id]}
                  </span>
                ) : null}
              </div>
              {sidebarOpen && (
                <span className="flex-1 text-left truncate flex items-center justify-between">
                  {item.label}
                  {navBadges[item.id] ? (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold">
                      {navBadges[item.id]! > 9 ? '9+' : navBadges[item.id]}
                    </span>
                  ) : null}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-red-400 transition-colors"
          >
            <Icon name="ArrowRightOnRectangleIcon" size={18} className="flex-shrink-0" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-4 md:px-6 bg-card flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="Bars3Icon" size={20} />
            </button>
            <h1 className="font-bold text-foreground capitalize text-sm md:text-base">
              {activeTab === 'dashboard' ? 'Dashboard Overview' : navItems.find(n => n.id === activeTab)?.label ?? ALL_NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            {activeTab === 'dashboard' && (
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${realtimeConnected ? 'bg-green-400 animate-pulse' : 'bg-muted-foreground'}`} />
                <span className="text-[10px] font-mono text-muted-foreground hidden sm:inline">{realtimeConnected ? 'Live' : 'Connecting…'}</span>
              </div>
            )}
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline">{adminUser?.email ?? ''}</span>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Icon name="UserIcon" size={16} className="text-primary" />
            </div>
          </div>
        </header>

        {/* Access denied banner */}
        {accessDeniedTab && (
          <div className="px-4 md:px-6 pt-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
              <Icon name="LockClosedIcon" size={16} className="text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400 font-mono">
                Your role (<span className="font-bold">{adminUser?.role?.display_name ?? 'Unknown'}</span>) does not have access to <span className="font-bold">{ALL_NAV_ITEMS.find(n => n.id === accessDeniedTab)?.label}</span>.
              </p>
              <button onClick={() => setAccessDeniedTab(null)} className="ml-auto text-red-400 hover:text-red-300">
                <Icon name="XMarkIcon" size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Metric Cards */}
              {metricsLoading ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="glass-dark rounded-xl p-4 md:p-5 border border-border animate-pulse">
                      <div className="h-3 bg-muted rounded w-2/3 mb-4" />
                      <div className="h-8 bg-muted rounded w-1/3 mb-2" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  {statCards.map((s) => (
                    <div key={s.label} className="glass-dark rounded-xl p-4 md:p-5 border border-border">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] md:text-xs font-mono text-muted-foreground uppercase tracking-wider leading-tight">{s.label}</span>
                        <Icon name={s.icon as 'EnvelopeIcon'} size={16} style={{ color: s.color }} />
                      </div>
                      <div className="text-2xl md:text-3xl font-extrabold text-gradient-cyan mb-1">{s.val}</div>
                      <p className="text-[10px] md:text-xs text-muted-foreground font-mono leading-tight">{s.sub}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Real-time Activity Widget */}
              <div className="glass-dark rounded-xl border border-border overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-foreground text-sm">Live Activity Feed</h3>
                    {totalUnread > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold animate-pulse">{totalUnread} new</span>
                    )}
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${realtimeConnected ? 'bg-green-400 animate-pulse' : 'bg-muted-foreground'}`} />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      {unreadCounts.applications > 0 && (
                        <button onClick={() => handleTabChange('jobs')} className="flex items-center gap-1 px-2 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors">
                          <Icon name="BriefcaseIcon" size={11} className="text-indigo-400" />
                          <span className="text-[10px] font-bold text-indigo-400">{unreadCounts.applications}</span>
                        </button>
                      )}
                      {unreadCounts.inquiries > 0 && (
                        <button onClick={() => handleTabChange('inquiries')} className="flex items-center gap-1 px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">
                          <Icon name="EnvelopeIcon" size={11} className="text-cyan-400" />
                          <span className="text-[10px] font-bold text-cyan-400">{unreadCounts.inquiries}</span>
                        </button>
                      )}
                      {unreadCounts.comments > 0 && (
                        <button onClick={() => handleTabChange('comments')} className="flex items-center gap-1 px-2 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors">
                          <Icon name="ChatBubbleLeftIcon" size={11} className="text-blue-400" />
                          <span className="text-[10px] font-bold text-blue-400">{unreadCounts.comments}</span>
                        </button>
                      )}
                    </div>
                    {totalUnread > 0 && (
                      <button onClick={markAllRead} className="text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                        Mark all read
                      </button>
                    )}
                  </div>
                </div>

                {metricsLoading ? (
                  <div className="p-5 space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0" />
                        <div className="flex-1 space-y-1.5">
                          <div className="h-3 bg-muted rounded w-1/3" />
                          <div className="h-2.5 bg-muted rounded w-1/2" />
                        </div>
                        <div className="h-3 bg-muted rounded w-12" />
                      </div>
                    ))}
                  </div>
                ) : activityFeed.length === 0 ? (
                  <div className="p-8 text-center">
                    <Icon name="InboxIcon" size={32} className="text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground font-mono">No recent activity</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {activityFeed.map((item) => {
                      const cfg = activityTypeConfig[item.type];
                      const isUnread = !seenIds.has(item.id);
                      return (
                        <div key={item.id} className={`flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/30 ${isUnread ? 'bg-primary/3' : ''}`}>
                          <div className={`w-8 h-8 rounded-full ${cfg.bg} flex items-center justify-center flex-shrink-0 relative`}>
                            <Icon name={cfg.icon as 'EnvelopeIcon'} size={14} className={cfg.color} />
                            {isUnread && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border border-background" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className={`text-sm font-medium truncate ${isUnread ? 'text-foreground' : 'text-foreground/80'}`}>{item.label}</p>
                              <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full flex-shrink-0 ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                              {isUnread && <span className="text-[9px] font-bold text-red-400 flex-shrink-0">NEW</span>}
                            </div>
                            <p className="text-xs text-muted-foreground font-mono truncate">{item.sub}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[10px] text-muted-foreground font-mono">{timeAgo(item.time)}</span>
                            <button onClick={() => handleTabChange(cfg.tab)} className="text-primary hover:text-accent transition-colors">
                              <Icon name="ArrowRightIcon" size={13} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recent Submissions */}
                <div className="glass-dark rounded-xl p-5 md:p-6 border border-border">
                  <h3 className="font-bold text-foreground mb-4 text-sm">Recent Submissions</h3>
                  {metricsLoading ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse flex justify-between py-2 border-b border-border last:border-0">
                          <div className="space-y-1.5">
                            <div className="h-3 bg-muted rounded w-32" />
                            <div className="h-2.5 bg-muted rounded w-24" />
                          </div>
                          <div className="h-3 bg-muted rounded w-14" />
                        </div>
                      ))}
                    </div>
                  ) : allRecent.length === 0 ? (
                    <p className="text-xs text-muted-foreground font-mono">No submissions yet.</p>
                  ) : (
                    <div className="space-y-0">
                      {allRecent.map((item) => (
                        <div key={`${item.type}-${item.id}`} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                          <div className="flex-1 min-w-0 mr-3">
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="text-sm font-medium text-foreground truncate">{item.label}</p>
                              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full flex-shrink-0 ${typeBadgeColor[item.type] ?? ''}`}>{item.type}</span>
                            </div>
                            <p className="text-xs text-muted-foreground font-mono truncate">{item.sub}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xs text-muted-foreground font-mono">{timeAgo(item.time)}</span>
                            <button onClick={() => handleTabChange(item.tab)} className="text-primary hover:text-accent transition-colors">
                              <Icon name="ArrowRightIcon" size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="glass-dark rounded-xl p-5 md:p-6 border border-border">
                  <h3 className="font-bold text-foreground mb-4 text-sm">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'New Blog Post', icon: 'PencilSquareIcon', tab: 'blog' as AdminTab },
                      { label: 'Post a Job', icon: 'PlusCircleIcon', tab: 'jobs' as AdminTab },
                      { label: 'Add Case Study', icon: 'FolderPlusIcon', tab: 'cases' as AdminTab },
                      { label: 'View Inquiries', icon: 'EnvelopeOpenIcon', tab: 'inquiries' as AdminTab },
                      { label: 'Enrollments', icon: 'AcademicCapIcon', tab: 'enrollments' as AdminTab },
                      { label: 'Newsletter', icon: 'MegaphoneIcon', tab: 'newsletter' as AdminTab },
                    ].filter((a) => canAccess(a.tab as AdminModule)).map((a) => (
                      <button key={a.label} onClick={() => handleTabChange(a.tab)}
                        className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group text-center">
                        <Icon name={a.icon as 'PencilSquareIcon'} size={18} className="text-primary group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] md:text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors leading-tight">{a.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Web Vitals Panel */}
              <div className="glass-dark rounded-xl border border-border overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Icon name="ChartBarIcon" size={16} className="text-primary" />
                    <h3 className="font-bold text-foreground text-sm">Core Web Vitals</h3>
                    <span className="text-[10px] font-mono text-muted-foreground">(current session)</span>
                  </div>
                  <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] font-mono text-primary hover:text-accent transition-colors">
                    <Icon name="ArrowTopRightOnSquareIcon" size={11} />
                    Search Console
                  </a>
                </div>
                {vitals.length === 0 ? (
                  <div className="p-6 text-center">
                    <p className="text-xs text-muted-foreground font-mono">Collecting vitals… navigate the site to populate metrics.</p>
                    <div className="mt-4 grid grid-cols-3 md:grid-cols-6 gap-3">
                      {(['LCP', 'FCP', 'CLS', 'TTFB', 'INP', 'FID'] as VitalName[]).map((name) => (
                        <div key={name} className="glass-dark rounded-lg p-3 border border-border text-center animate-pulse">
                          <div className="text-xs font-mono font-bold text-muted-foreground mb-1">{name}</div>
                          <div className="h-5 bg-muted rounded w-12 mx-auto mb-1" />
                          <div className="h-3 bg-muted rounded w-8 mx-auto" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-5">
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {vitals.map((v) => (
                        <div key={v.name} className={`rounded-lg p-3 border text-center ${ratingBg[v.rating]}`}>
                          <div className="text-xs font-mono font-bold text-foreground mb-1">{v.name}</div>
                          <div className={`text-base font-extrabold font-mono ${ratingColor[v.rating]}`}>{formatVitalValue(v.name, v.value)}</div>
                          <div className={`text-[9px] font-mono capitalize mt-0.5 ${ratingColor[v.rating]}`}>{v.rating === 'needs-improvement' ? 'improve' : v.rating}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-[10px] font-mono text-muted-foreground">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> Good</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Needs Improvement</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> Poor</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Pending summary row */}
              {metrics && (metrics.pendingInquiries > 0 || metrics.pendingApplications > 0 || metrics.pendingEnrollments > 0) && (
                <div className="glass-dark rounded-xl p-5 border border-amber-500/20 bg-amber-500/5">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon name="ExclamationTriangleIcon" size={16} className="text-amber-400" />
                    <h3 className="text-sm font-bold text-amber-400">Pending Action Required</h3>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {metrics.pendingInquiries > 0 && (
                      <button onClick={() => handleTabChange('inquiries')} className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px] font-bold">{metrics.pendingInquiries}</span>
                        pending inquiries
                      </button>
                    )}
                    {metrics.pendingApplications > 0 && (
                      <button onClick={() => handleTabChange('jobs')} className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                        <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold">{metrics.pendingApplications}</span>
                        job applications
                      </button>
                    )}
                    {metrics.pendingEnrollments > 0 && (
                      <button onClick={() => handleTabChange('enrollments')} className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                        <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px] font-bold">{metrics.pendingEnrollments}</span>
                        training enrollments
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'blog' && <AdminBlogManager />}
          {activeTab === 'jobs' && <AdminJobsManager />}
          {activeTab === 'cases' && <AdminCaseStudiesManager />}
          {activeTab === 'team' && <AdminTeamManager />}
          {activeTab === 'inquiries' && <AdminInquiries />}
          {activeTab === 'newsletter' && <AdminNewsletterManager />}
          {activeTab === 'enrollments' && <AdminEnrollmentsManager />}
          {activeTab === 'comments' && <AdminCommentsManager />}
          {activeTab === 'admin_users' && <AdminUsersManager />}
        </main>
      </div>
    </div>
  );
}

// ─── Exported wrapper with RBAC provider ──────────────────────────────────────
export default function AdminDashboard() {
  return (
    <AdminRBACProvider>
      <AdminDashboardInner />
    </AdminRBACProvider>
  );
}