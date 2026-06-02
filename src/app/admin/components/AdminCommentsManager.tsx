'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

interface BlogComment {
  id: string;
  post_slug: string;
  author_name: string;
  author_email: string | null;
  body: string;
  is_flagged: boolean;
  is_approved: boolean;
  admin_note: string | null;
  created_at: string;
}

type FilterTab = 'all' | 'pending' | 'approved' | 'flagged';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function AdminCommentsManager() {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<BlogComment | null>(null);
  const [adminNote, setAdminNote] = useState('');
  const [saving, setSaving] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from('blog_comments')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setComments(data as BlogComment[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchComments(); }, [fetchComments]);

  const filtered = comments.filter((c) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'pending' && !c.is_approved && !c.is_flagged) ||
      (filter === 'approved' && c.is_approved) ||
      (filter === 'flagged' && c.is_flagged);
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.author_name.toLowerCase().includes(q) ||
      c.body.toLowerCase().includes(q) ||
      c.post_slug.toLowerCase().includes(q) ||
      (c.author_email ?? '').toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const counts = {
    all: comments.length,
    pending: comments.filter((c) => !c.is_approved && !c.is_flagged).length,
    approved: comments.filter((c) => c.is_approved).length,
    flagged: comments.filter((c) => c.is_flagged).length,
  };

  const updateComment = async (id: string, patch: Partial<BlogComment>) => {
    setSaving(id);
    const supabase = createClient();
    await supabase.from('blog_comments').update(patch).eq('id', id);
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    if (selected?.id === id) setSelected((prev) => prev ? { ...prev, ...patch } : null);
    setSaving(null);
  };

  const deleteComment = async (id: string) => {
    setSaving(id);
    const supabase = createClient();
    await supabase.from('blog_comments').delete().eq('id', id);
    setComments((prev) => prev.filter((c) => c.id !== id));
    if (selected?.id === id) setSelected(null);
    setSaving(null);
    setDeleteConfirm(null);
  };

  const saveNote = async () => {
    if (!selected) return;
    await updateComment(selected.id, { admin_note: adminNote });
  };

  const openDetail = (c: BlogComment) => {
    setSelected(c);
    setAdminNote(c.admin_note ?? '');
  };

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'approved', label: 'Approved' },
    { id: 'flagged', label: 'Flagged' },
  ];

  const filterBadgeColor: Record<FilterTab, string> = {
    all: 'bg-muted text-muted-foreground',
    pending: 'bg-amber-500/15 text-amber-400',
    approved: 'bg-green-500/15 text-green-400',
    flagged: 'bg-red-500/15 text-red-400',
  };

  return (
    <div className="flex gap-6 h-full">
      {/* Left panel */}
      <div className="flex-1 min-w-0 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">Comments</h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Moderate reader comments on blog posts
            </p>
          </div>
          <button
            onClick={fetchComments}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-muted-foreground border border-border rounded-sm hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <Icon name="ArrowPathIcon" size={13} />
            Refresh
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 flex-wrap">
          {filterTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                filter === t.id
                  ? 'bg-primary/10 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground border border-transparent hover:border-border'
              }`}
            >
              {t.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${filterBadgeColor[t.id]}`}>
                {counts[t.id]}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by author, content, or post slug…"
            className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
          />
        </div>

        {/* Comments list */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-dark rounded-xl border border-border p-4 animate-pulse">
                <div className="flex justify-between mb-2">
                  <div className="h-3 bg-muted rounded w-32" />
                  <div className="h-3 bg-muted rounded w-16" />
                </div>
                <div className="h-3 bg-muted rounded w-full mb-1.5" />
                <div className="h-3 bg-muted rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-dark rounded-xl border border-border p-10 text-center">
            <Icon name="ChatBubbleLeftRightIcon" size={32} className="text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm font-mono text-muted-foreground">No comments found.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((c) => (
              <div
                key={c.id}
                onClick={() => openDetail(c)}
                className={`glass-dark rounded-xl border transition-all cursor-pointer p-4 group ${
                  selected?.id === c.id
                    ? 'border-primary/40 bg-primary/5' :'border-border hover:border-primary/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-bold text-foreground">{c.author_name}</span>
                      {c.author_email && (
                        <span className="text-xs font-mono text-muted-foreground truncate">{c.author_email}</span>
                      )}
                      <span className="text-xs font-mono text-muted-foreground/60">·</span>
                      <span className="text-xs font-mono text-muted-foreground">{timeAgo(c.created_at)}</span>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground line-clamp-2 leading-relaxed mb-2">
                      {c.body}
                    </p>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground">
                        /{c.post_slug}
                      </span>
                      {c.is_approved && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-green-500/15 text-green-400">
                          Approved
                        </span>
                      )}
                      {c.is_flagged && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/15 text-red-400">
                          Flagged
                        </span>
                      )}
                      {!c.is_approved && !c.is_flagged && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!c.is_approved && (
                      <button
                        onClick={(e) => { e.stopPropagation(); updateComment(c.id, { is_approved: true, is_flagged: false }); }}
                        disabled={saving === c.id}
                        title="Approve"
                        className="p-1.5 rounded-lg hover:bg-green-500/10 text-muted-foreground hover:text-green-400 transition-colors"
                      >
                        <Icon name="CheckIcon" size={14} />
                      </button>
                    )}
                    {c.is_approved && (
                      <button
                        onClick={(e) => { e.stopPropagation(); updateComment(c.id, { is_approved: false }); }}
                        disabled={saving === c.id}
                        title="Unapprove"
                        className="p-1.5 rounded-lg hover:bg-amber-500/10 text-muted-foreground hover:text-amber-400 transition-colors"
                      >
                        <Icon name="XMarkIcon" size={14} />
                      </button>
                    )}
                    {!c.is_flagged && (
                      <button
                        onClick={(e) => { e.stopPropagation(); updateComment(c.id, { is_flagged: true, is_approved: false }); }}
                        disabled={saving === c.id}
                        title="Flag"
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-400 transition-colors"
                      >
                        <Icon name="FlagIcon" size={14} />
                      </button>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); setDeleteConfirm(c.id); }}
                      disabled={saving === c.id}
                      title="Delete"
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-400 transition-colors"
                    >
                      <Icon name="TrashIcon" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right detail panel */}
      {selected && (
        <div className="w-80 flex-shrink-0 glass-dark rounded-xl border border-border p-5 space-y-5 self-start sticky top-0">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Comment Detail</h3>
            <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="XMarkIcon" size={16} />
            </button>
          </div>

          {/* Author */}
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Author</p>
            <p className="text-sm font-bold text-foreground">{selected.author_name}</p>
            {selected.author_email && (
              <p className="text-xs font-mono text-muted-foreground">{selected.author_email}</p>
            )}
          </div>

          {/* Post */}
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Post</p>
            <p className="text-xs font-mono text-primary">/{selected.post_slug}</p>
          </div>

          {/* Submitted */}
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Submitted</p>
            <p className="text-xs font-mono text-foreground">{new Date(selected.created_at).toLocaleString()}</p>
          </div>

          {/* Comment body */}
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Comment</p>
            <p className="text-sm text-muted-foreground font-mono leading-relaxed bg-muted/20 rounded-lg p-3 border border-border">
              {selected.body}
            </p>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Status</p>
            <div className="flex gap-2">
              <button
                onClick={() => updateComment(selected.id, { is_approved: !selected.is_approved, is_flagged: selected.is_approved ? selected.is_flagged : false })}
                disabled={saving === selected.id}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-sm text-xs font-mono font-bold transition-colors ${
                  selected.is_approved
                    ? 'bg-green-500/15 text-green-400 border border-green-500/30' :'border border-border text-muted-foreground hover:border-green-500/30 hover:text-green-400'
                }`}
              >
                <Icon name="CheckCircleIcon" size={13} />
                {selected.is_approved ? 'Approved' : 'Approve'}
              </button>
              <button
                onClick={() => updateComment(selected.id, { is_flagged: !selected.is_flagged, is_approved: selected.is_flagged ? selected.is_approved : false })}
                disabled={saving === selected.id}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-sm text-xs font-mono font-bold transition-colors ${
                  selected.is_flagged
                    ? 'bg-red-500/15 text-red-400 border border-red-500/30' :'border border-border text-muted-foreground hover:border-red-500/30 hover:text-red-400'
                }`}
              >
                <Icon name="FlagIcon" size={13} />
                {selected.is_flagged ? 'Flagged' : 'Flag'}
              </button>
            </div>
          </div>

          {/* Admin note */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Admin Note</p>
            <textarea
              rows={3}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder="Internal note (not visible to readers)…"
              className="w-full px-3 py-2 rounded-sm border border-border bg-input text-foreground text-xs focus:outline-none focus:border-primary font-mono transition-colors resize-none"
            />
            <button
              onClick={saveNote}
              disabled={saving === selected.id}
              className="w-full py-2 bg-primary/10 text-primary border border-primary/30 rounded-sm text-xs font-mono font-bold hover:bg-primary/20 transition-colors"
            >
              {saving === selected.id ? 'Saving…' : 'Save Note'}
            </button>
          </div>

          {/* Delete */}
          {deleteConfirm === selected.id ? (
            <div className="space-y-2 p-3 rounded-lg border border-red-500/30 bg-red-500/5">
              <p className="text-xs font-mono text-red-400">Delete this comment permanently?</p>
              <div className="flex gap-2">
                <button
                  onClick={() => deleteComment(selected.id)}
                  className="flex-1 py-1.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-sm text-xs font-mono font-bold hover:bg-red-500/30 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-1.5 border border-border text-muted-foreground rounded-sm text-xs font-mono hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setDeleteConfirm(selected.id)}
              className="w-full flex items-center justify-center gap-1.5 py-2 border border-border text-muted-foreground rounded-sm text-xs font-mono hover:border-red-500/30 hover:text-red-400 transition-colors"
            >
              <Icon name="TrashIcon" size={13} />
              Delete Comment
            </button>
          )}
        </div>
      )}
    </div>
  );
}
