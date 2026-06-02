'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

type InquiryStatus = 'new' | 'in-progress' | 'responded' | 'closed';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  design_type: string;
  timeline: string;
  message: string;
  newsletter: boolean;
  status: InquiryStatus;
  submitted_at: string;
};

const statusColors: Record<InquiryStatus, string> = {
  'new': 'bg-primary/15 text-primary border-primary/30',
  'in-progress': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  'responded': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  'closed': 'bg-muted text-muted-foreground border-border',
};

const ALL_STATUSES: InquiryStatus[] = ['new', 'in-progress', 'responded', 'closed'];

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkStatus, setBulkStatus] = useState<InquiryStatus | ''>('');
  const [updating, setUpdating] = useState(false);

  const supabase = createClient();

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('contact_inquiries')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (filterStatus) {
        query = query.eq('status', filterStatus);
      }

      const { data, error: fetchError } = await query;
      if (fetchError) throw fetchError;
      setInquiries(data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const filtered = inquiries.filter(i => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      i.name.toLowerCase().includes(q) ||
      i.email.toLowerCase().includes(q) ||
      i.company.toLowerCase().includes(q) ||
      i.message.toLowerCase().includes(q)
    );
  });

  const updateStatus = async (id: string, status: InquiryStatus) => {
    setUpdating(true);
    try {
      const { error: updateError } = await supabase
        .from('contact_inquiries')
        .update({ status })
        .eq('id', id);
      if (updateError) throw updateError;
      setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleBulkAction = async () => {
    if (!bulkStatus || selectedIds.size === 0) return;
    setUpdating(true);
    try {
      const ids = Array.from(selectedIds);
      const { error: updateError } = await supabase
        .from('contact_inquiries')
        .update({ status: bulkStatus })
        .in('id', ids);
      if (updateError) throw updateError;
      setInquiries(prev => prev.map(i => selectedIds.has(i.id) ? { ...i, status: bulkStatus } : i));
      if (selected && selectedIds.has(selected.id)) {
        setSelected(prev => prev ? { ...prev, status: bulkStatus } : null);
      }
      setSelectedIds(new Set());
      setBulkStatus('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Bulk update failed');
    } finally {
      setUpdating(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map(i => i.id)));
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const counts = ALL_STATUSES.reduce((acc, s) => {
    acc[s] = inquiries.filter(i => i.status === s).length;
    return acc;
  }, {} as Record<InquiryStatus, number>);

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {ALL_STATUSES.map(s => (
          <div key={s} className={`glass-dark rounded-xl p-4 border text-center cursor-pointer transition-all ${filterStatus === s ? 'border-primary/50' : 'border-border hover:border-primary/30'}`}
            onClick={() => setFilterStatus(filterStatus === s ? '' : s)}>
            <p className={`text-2xl font-bold font-mono ${statusColors[s].split(' ')[1]}`}>{counts[s]}</p>
            <p className="text-xs font-mono text-muted-foreground capitalize mt-1">{s}</p>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setFilterStatus('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${filterStatus === '' ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}>
            All ({inquiries.length})
          </button>
          {ALL_STATUSES.map(s => (
            <button key={s} onClick={() => setFilterStatus(filterStatus === s ? '' : s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${filterStatus === s ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}>
              {s} ({counts[s]})
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search inquiries..."
            className="w-full pl-8 pr-4 py-2 rounded-lg border border-border bg-input text-foreground text-xs font-mono focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 p-3 glass-dark rounded-xl border border-primary/30">
          <span className="text-xs font-mono text-primary">{selectedIds.size} selected</span>
          <select
            value={bulkStatus}
            onChange={e => setBulkStatus(e.target.value as InquiryStatus | '')}
            className="px-3 py-1.5 rounded-lg border border-border bg-input text-foreground text-xs font-mono focus:outline-none focus:border-primary">
            <option value="">Set status...</option>
            {ALL_STATUSES.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={handleBulkAction}
            disabled={!bulkStatus || updating}
            className="px-4 py-1.5 bg-primary text-primary-foreground text-xs font-mono font-bold rounded-lg disabled:opacity-50 hover:bg-accent transition-colors">
            {updating ? 'Updating...' : 'Apply'}
          </button>
          <button onClick={() => setSelectedIds(new Set())} className="text-xs font-mono text-muted-foreground hover:text-foreground ml-auto">
            Clear
          </button>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-mono">{error}</div>
      )}

      {loading ? (
        <div className="text-center py-16 text-muted-foreground font-mono text-sm">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading inquiries...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* List */}
          <div className="space-y-3">
            {filtered.length > 0 && (
              <div className="flex items-center gap-2 px-1">
                <input
                  type="checkbox"
                  checked={selectedIds.size === filtered.length && filtered.length > 0}
                  onChange={toggleSelectAll}
                  className="w-3.5 h-3.5 accent-primary"
                />
                <span className="text-xs font-mono text-muted-foreground">{filtered.length} inquiries</span>
              </div>
            )}
            {filtered.map((inq) => (
              <div key={inq.id} className={`flex items-start gap-3 glass-dark rounded-xl p-4 border transition-all duration-300 ${selected?.id === inq.id ? 'border-primary/50' : 'border-border hover:border-primary/30'}`}>
                <input
                  type="checkbox"
                  checked={selectedIds.has(inq.id)}
                  onChange={() => toggleSelect(inq.id)}
                  className="w-3.5 h-3.5 accent-primary mt-1 flex-shrink-0"
                  onClick={e => e.stopPropagation()}
                />
                <button className="flex-1 text-left" onClick={() => setSelected(inq)}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-foreground text-sm">{inq.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-mono border flex-shrink-0 ${statusColors[inq.status]}`}>{inq.status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">{inq.company || '—'} · {inq.service || '—'}</p>
                  <p className="text-xs text-muted-foreground mt-1 truncate">{inq.message}</p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">{formatDate(inq.submitted_at)}</p>
                </button>
              </div>
            ))}
            {filtered.length === 0 && !loading && (
              <p className="text-center text-muted-foreground font-mono text-sm py-8">No inquiries found.</p>
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="glass-dark rounded-xl p-6 border border-primary/30 space-y-4 h-fit sticky top-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-foreground text-base">{selected.name}</h3>
                  <p className="text-xs text-primary font-mono">{selected.email}</p>
                </div>
                <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">
                  <Icon name="XMarkIcon" size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                {[
                  { label: 'Company', val: selected.company || '—' },
                  { label: 'Phone', val: selected.phone || '—' },
                  { label: 'Service', val: selected.service || '—' },
                  { label: 'Design Type', val: selected.design_type || '—' },
                  { label: 'Timeline', val: selected.timeline || '—' },
                  { label: 'Submitted', val: formatDate(selected.submitted_at) },
                ].map(f => (
                  <div key={f.label}>
                    <span className="text-muted-foreground uppercase tracking-wider block">{f.label}</span>
                    <span className="text-foreground">{f.val}</span>
                  </div>
                ))}
              </div>

              {selected.newsletter && (
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <Icon name="CheckCircleIcon" size={14} variant="solid" />
                  Subscribed to newsletter
                </div>
              )}

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Message</span>
                <p className="text-sm text-foreground/80 leading-relaxed glass-dark rounded-lg p-3 border border-border">{selected.message || '—'}</p>
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Update Status</span>
                <div className="flex flex-wrap gap-2">
                  {ALL_STATUSES.map(s => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)} disabled={updating}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all border disabled:opacity-50 ${selected.status === s ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <a href={`mailto:${selected.email}?subject=Re: Your inquiry to SmartNeural Solutions`}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors">
                <Icon name="EnvelopeIcon" size={14} /> Reply via Email
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}