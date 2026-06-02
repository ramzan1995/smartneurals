'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

// ─── Types ────────────────────────────────────────────────────────────────────
type Subscriber = {
  id: string;
  email: string;
  source: string;
  is_active: boolean;
  subscribed_at: string;
};

type Template = {
  id: string;
  name: string;
  subject: string;
  body: string;
  created_at: string;
};

type Campaign = {
  id: string;
  subject: string;
  body: string;
  template_id: string | null;
  status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
  scheduled_at: string | null;
  sent_at: string | null;
  recipient_count: number;
  created_at: string;
};

type Tab = 'subscribers' | 'campaigns' | 'templates';

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

const statusColors: Record<Campaign['status'], string> = {
  draft: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  scheduled: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  sent: 'bg-green-500/15 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/15 text-red-400 border-red-500/30',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SubscribersTab() {
  const supabase = createClient();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('subscribed_at', { ascending: false });
    if (e) setError(e.message);
    else setSubscribers(data || []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetch(); }, [fetch]);

  const filtered = subscribers.filter(s =>
    s.email.toLowerCase().includes(search.toLowerCase()) &&
    (filter === 'all' || (filter === 'active' ? s.is_active : !s.is_active))
  );

  const activeCount = subscribers.filter(s => s.is_active).length;

  const handleToggle = async (s: Subscriber) => {
    setTogglingId(s.id);
    const { error: e } = await supabase
      .from('newsletter_subscribers')
      .update({ is_active: !s.is_active })
      .eq('id', s.id);
    if (!e) setSubscribers(prev => prev.map(x => x.id === s.id ? { ...x, is_active: !x.is_active } : x));
    setTogglingId(null);
  };

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total', val: subscribers.length, icon: 'UsersIcon', color: '#00BFFF' },
          { label: 'Active', val: activeCount, icon: 'CheckCircleIcon', color: '#22c55e' },
          { label: 'Unsubscribed', val: subscribers.length - activeCount, icon: 'XCircleIcon', color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="glass-dark rounded-xl p-4 border border-border text-center">
            <Icon name={s.icon as 'UsersIcon'} size={20} style={{ color: s.color }} className="mx-auto mb-1.5" />
            <div className="text-2xl font-extrabold text-gradient-cyan">{loading ? '—' : s.val}</div>
            <p className="text-xs text-muted-foreground font-mono">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Icon name="MagnifyingGlassIcon" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search subscribers…"
            className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors" />
        </div>
        <div className="flex gap-1">
          {(['all', 'active', 'inactive'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${filter === f ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="glass-dark rounded-xl p-4 border border-red-500/30 text-red-400 text-sm font-mono flex items-center gap-2">
          <Icon name="ExclamationCircleIcon" size={15} />{error}
        </div>
      )}

      {/* Table */}
      <div className="glass-dark rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 px-5 py-3 border-b border-border text-xs font-mono uppercase tracking-wider text-muted-foreground">
          <span className="col-span-2">Email</span>
          <span className="hidden md:block">Source</span>
          <span className="hidden md:block">Subscribed</span>
          <span>Status</span>
        </div>
        <div className="divide-y divide-border">
          {loading ? (
            <div className="px-5 py-8 text-center text-muted-foreground font-mono text-sm flex items-center justify-center gap-2">
              <Icon name="ArrowPathIcon" size={15} className="animate-spin" /> Loading…
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-5 py-8 text-center text-muted-foreground font-mono text-sm">No subscribers found.</div>
          ) : filtered.map(s => (
            <div key={s.id} className="grid grid-cols-3 md:grid-cols-5 gap-4 px-5 py-3 items-center hover:bg-primary/5 transition-colors">
              <span className="col-span-2 text-sm font-mono text-foreground/80 truncate">{s.email}</span>
              <span className="hidden md:block text-xs text-muted-foreground font-mono">{s.source}</span>
              <span className="hidden md:block text-xs text-muted-foreground font-mono">{formatDate(s.subscribed_at)}</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-mono border ${s.is_active ? 'bg-green-500/15 text-green-400 border-green-500/30' : 'bg-muted text-muted-foreground border-border'}`}>
                  {s.is_active ? 'Active' : 'Inactive'}
                </span>
                <button onClick={() => handleToggle(s)} disabled={togglingId === s.id}
                  className="text-muted-foreground hover:text-primary transition-colors ml-auto disabled:opacity-50"
                  title={s.is_active ? 'Deactivate' : 'Activate'}>
                  <Icon name={s.is_active ? 'EyeSlashIcon' : 'EyeIcon'} size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Campaigns Tab ────────────────────────────────────────────────────────────
function CampaignsTab() {
  const supabase = createClient();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [subscribers, setSubscribers] = useState<{ count: number }>({ count: 0 });
  const [loading, setLoading] = useState(true);
  const [showCompose, setShowCompose] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | Campaign['status']>('all');

  const emptyCampaign = {
    subject: '',
    body: '',
    template_id: '',
    status: 'draft' as Campaign['status'],
    scheduled_at: '',
  };
  const [form, setForm] = useState(emptyCampaign);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [cRes, tRes, sRes] = await Promise.all([
      supabase.from('newsletter_campaigns').select('*').order('created_at', { ascending: false }),
      supabase.from('newsletter_templates').select('*').order('name'),
      supabase.from('newsletter_subscribers').select('*', { count: 'exact', head: true }).eq('is_active', true),
    ]);
    if (!cRes.error) setCampaigns(cRes.data || []);
    if (!tRes.error) setTemplates(tRes.data || []);
    setSubscribers({ count: sRes.count ?? 0 });
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const openNew = () => {
    setEditingCampaign(null);
    setForm(emptyCampaign);
    setError('');
    setShowCompose(true);
  };

  const openEdit = (c: Campaign) => {
    setEditingCampaign(c);
    setForm({
      subject: c.subject,
      body: c.body,
      template_id: c.template_id || '',
      status: c.status,
      scheduled_at: c.scheduled_at ? c.scheduled_at.slice(0, 16) : '',
    });
    setError('');
    setShowCompose(true);
  };

  const applyTemplate = (tId: string) => {
    const t = templates.find(x => x.id === tId);
    if (t) setForm(f => ({ ...f, template_id: tId, subject: t.subject, body: t.body }));
    else setForm(f => ({ ...f, template_id: tId }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload: Record<string, unknown> = {
      subject: form.subject,
      body: form.body,
      template_id: form.template_id || null,
      status: form.status,
      scheduled_at: form.status === 'scheduled' && form.scheduled_at ? new Date(form.scheduled_at).toISOString() : null,
    };

    if (form.status === 'sent') {
      payload.sent_at = new Date().toISOString();
      payload.recipient_count = subscribers.count;
    }

    let err;
    if (editingCampaign) {
      const res = await supabase.from('newsletter_campaigns').update(payload).eq('id', editingCampaign.id);
      err = res.error;
    } else {
      const res = await supabase.from('newsletter_campaigns').insert([payload]);
      err = res.error;
    }

    if (err) {
      setError(err.message);
    } else {
      setShowCompose(false);
      fetchAll();
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this campaign?')) return;
    await supabase.from('newsletter_campaigns').delete().eq('id', id);
    setCampaigns(prev => prev.filter(c => c.id !== id));
  };

  const handleMarkSent = async (c: Campaign) => {
    if (!confirm(`Mark this campaign as sent to ${subscribers.count} active subscribers?`)) return;
    const { error: e } = await supabase.from('newsletter_campaigns').update({
      status: 'sent',
      sent_at: new Date().toISOString(),
      recipient_count: subscribers.count,
    }).eq('id', c.id);
    if (!e) fetchAll();
  };

  const filtered = campaigns.filter(c => filterStatus === 'all' || c.status === filterStatus);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {(['all', 'draft', 'scheduled', 'sent', 'cancelled'] as const).map(f => (
            <button key={f} onClick={() => setFilterStatus(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${filterStatus === f ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}>
              {f}
            </button>
          ))}
        </div>
        <button onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors flex-shrink-0">
          <Icon name="PlusIcon" size={14} /> New Campaign
        </button>
      </div>

      {/* Compose / Edit Form */}
      {showCompose && (
        <div className="glass-dark rounded-xl p-6 border border-primary/30 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-foreground text-sm tracking-wide">
              {editingCampaign ? 'Edit Campaign' : 'New Campaign'}
            </h3>
            <button onClick={() => setShowCompose(false)} className="text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="XMarkIcon" size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            {/* Template picker */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Load Template (optional)</label>
              <select value={form.template_id} onChange={e => applyTemplate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                <option value="">— Select a template —</option>
                {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Subject *</label>
              <input type="text" required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="SNS Technical Update: May 2026" />
            </div>

            {/* Body */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Body *</label>
              <textarea rows={10} required value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-y"
                placeholder="Write your newsletter content…" />
            </div>

            {/* Status + Schedule */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Campaign['status'] }))}
                  className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="sent">Mark as Sent</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              {form.status === 'scheduled' && (
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Schedule Date & Time *</label>
                  <input type="datetime-local" required={form.status === 'scheduled'} value={form.scheduled_at}
                    onChange={e => setForm(f => ({ ...f, scheduled_at: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors" />
                </div>
              )}
            </div>

            {form.status === 'sent' && (
              <div className="flex items-center gap-2 text-xs text-yellow-400 font-mono bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-4 py-2.5">
                <Icon name="InformationCircleIcon" size={14} />
                This will record the campaign as sent to {subscribers.count} active subscribers.
              </div>
            )}

            {error && (
              <div className="text-xs text-red-400 font-mono flex items-center gap-2">
                <Icon name="ExclamationCircleIcon" size={14} />{error}
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={saving}
                className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors flex items-center gap-2 disabled:opacity-60">
                <Icon name={saving ? 'ArrowPathIcon' : 'CheckIcon'} size={13} className={saving ? 'animate-spin' : ''} />
                {saving ? 'Saving…' : editingCampaign ? 'Update Campaign' : 'Save Campaign'}
              </button>
              <button type="button" onClick={() => setShowCompose(false)}
                className="px-6 py-2.5 border border-border text-muted-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:text-foreground transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Campaign List */}
      {loading ? (
        <div className="glass-dark rounded-xl p-8 border border-border text-center text-muted-foreground font-mono text-sm flex items-center justify-center gap-2">
          <Icon name="ArrowPathIcon" size={15} className="animate-spin" /> Loading campaigns…
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-dark rounded-xl p-10 border border-border text-center space-y-3">
          <Icon name="MegaphoneIcon" size={32} className="text-muted-foreground mx-auto" />
          <p className="text-muted-foreground font-mono text-sm">No campaigns yet. Create your first campaign.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(c => (
            <div key={c.id} className="glass-dark rounded-xl border border-border p-5 hover:border-primary/30 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-mono border capitalize ${statusColors[c.status]}`}>{c.status}</span>
                    {c.status === 'sent' && (
                      <span className="text-xs text-muted-foreground font-mono">→ {c.recipient_count} recipients</span>
                    )}
                  </div>
                  <h4 className="text-sm font-semibold text-foreground truncate">{c.subject}</h4>
                  <p className="text-xs text-muted-foreground font-mono mt-1 line-clamp-2">{c.body.slice(0, 120)}…</p>
                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground font-mono">
                    <span>Created {formatDate(c.created_at)}</span>
                    {c.status === 'scheduled' && c.scheduled_at && <span className="text-blue-400">Scheduled: {formatDateTime(c.scheduled_at)}</span>}
                    {c.status === 'sent' && c.sent_at && <span className="text-green-400">Sent: {formatDateTime(c.sent_at)}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {(c.status === 'draft' || c.status === 'scheduled') && (
                    <button onClick={() => handleMarkSent(c)} title="Mark as Sent"
                      className="p-2 rounded-lg border border-green-500/30 text-green-400 hover:bg-green-500/10 transition-colors">
                      <Icon name="PaperAirplaneIcon" size={14} />
                    </button>
                  )}
                  <button onClick={() => openEdit(c)} title="Edit"
                    className="p-2 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">
                    <Icon name="PencilIcon" size={14} />
                  </button>
                  <button onClick={() => handleDelete(c.id)} title="Delete"
                    className="p-2 rounded-lg border border-border text-muted-foreground hover:text-red-400 hover:border-red-500/30 transition-colors">
                    <Icon name="TrashIcon" size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Templates Tab ────────────────────────────────────────────────────────────
function TemplatesTab() {
  const supabase = createClient();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Template | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<Template | null>(null);

  const emptyForm = { name: '', subject: '', body: '' };
  const [form, setForm] = useState(emptyForm);

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.from('newsletter_templates').select('*').order('name');
    if (!e) setTemplates(data || []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchTemplates(); }, [fetchTemplates]);

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm);
    setError('');
    setShowForm(true);
  };

  const openEdit = (t: Template) => {
    setEditing(t);
    setForm({ name: t.name, subject: t.subject, body: t.body });
    setError('');
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = { name: form.name, subject: form.subject, body: form.body };
    let err;
    if (editing) {
      const res = await supabase.from('newsletter_templates').update(payload).eq('id', editing.id);
      err = res.error;
    } else {
      const res = await supabase.from('newsletter_templates').insert([payload]);
      err = res.error;
    }
    if (err) setError(err.message);
    else { setShowForm(false); fetchTemplates(); }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this template?')) return;
    await supabase.from('newsletter_templates').delete().eq('id', id);
    setTemplates(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors">
          <Icon name="PlusIcon" size={14} /> New Template
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="glass-dark rounded-xl p-6 border border-primary/30 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-foreground text-sm tracking-wide">{editing ? 'Edit Template' : 'New Template'}</h3>
            <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="XMarkIcon" size={18} />
            </button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Template Name *</label>
              <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="Monthly Technical Update" />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Default Subject *</label>
              <input type="text" required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="SNS Technical Update: {{month}} {{year}}" />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Body *</label>
              <textarea rows={12} required value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-y"
                placeholder="Write your template content…" />
            </div>
            {error && <div className="text-xs text-red-400 font-mono flex items-center gap-2"><Icon name="ExclamationCircleIcon" size={14} />{error}</div>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving}
                className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors flex items-center gap-2 disabled:opacity-60">
                <Icon name={saving ? 'ArrowPathIcon' : 'CheckIcon'} size={13} className={saving ? 'animate-spin' : ''} />
                {saving ? 'Saving…' : editing ? 'Update Template' : 'Save Template'}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-6 py-2.5 border border-border text-muted-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:text-foreground transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-dark rounded-2xl border border-border w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">{preview.name}</h3>
              <button onClick={() => setPreview(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Subject</p>
              <p className="text-sm text-foreground font-mono bg-input border border-border rounded-sm px-4 py-2.5">{preview.subject}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Body</p>
              <pre className="text-sm text-foreground font-mono bg-input border border-border rounded-sm px-4 py-3 whitespace-pre-wrap leading-relaxed">{preview.body}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Template List */}
      {loading ? (
        <div className="glass-dark rounded-xl p-8 border border-border text-center text-muted-foreground font-mono text-sm flex items-center justify-center gap-2">
          <Icon name="ArrowPathIcon" size={15} className="animate-spin" /> Loading templates…
        </div>
      ) : templates.length === 0 ? (
        <div className="glass-dark rounded-xl p-10 border border-border text-center space-y-3">
          <Icon name="DocumentTextIcon" size={32} className="text-muted-foreground mx-auto" />
          <p className="text-muted-foreground font-mono text-sm">No templates yet. Create your first template.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map(t => (
            <div key={t.id} className="glass-dark rounded-xl border border-border p-5 hover:border-primary/30 transition-colors space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-foreground truncate">{t.name}</h4>
                  <p className="text-xs text-muted-foreground font-mono truncate mt-0.5">{t.subject}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button onClick={() => setPreview(t)} title="Preview"
                    className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">
                    <Icon name="EyeIcon" size={13} />
                  </button>
                  <button onClick={() => openEdit(t)} title="Edit"
                    className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">
                    <Icon name="PencilIcon" size={13} />
                  </button>
                  <button onClick={() => handleDelete(t.id)} title="Delete"
                    className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-red-400 hover:border-red-500/30 transition-colors">
                    <Icon name="TrashIcon" size={13} />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground font-mono line-clamp-2">{t.body.slice(0, 100)}…</p>
              <p className="text-xs text-muted-foreground font-mono">Created {formatDate(t.created_at)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminNewsletterManager() {
  const [activeTab, setActiveTab] = useState<Tab>('subscribers');

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'subscribers', label: 'Subscribers', icon: 'UsersIcon' },
    { id: 'campaigns', label: 'Campaigns', icon: 'MegaphoneIcon' },
    { id: 'templates', label: 'Templates', icon: 'DocumentTextIcon' },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-1 border-b border-border pb-0">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-all border-b-2 -mb-px ${
              activeTab === t.id
                ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}>
            <Icon name={t.icon as 'UsersIcon'} size={14} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'subscribers' && <SubscribersTab />}
      {activeTab === 'campaigns' && <CampaignsTab />}
      {activeTab === 'templates' && <TemplatesTab />}
    </div>
  );
}