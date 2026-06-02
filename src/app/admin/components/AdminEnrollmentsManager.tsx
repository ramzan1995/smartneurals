'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

interface Enrollment {
  id: string;
  name: string;
  email: string;
  phone: string;
  program: string;
  background: string;
  status: string;
  notes: string;
  submitted_at: string;
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  reviewing: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  accepted: 'text-green-400 bg-green-400/10 border-green-400/30',
  rejected: 'text-red-400 bg-red-400/10 border-red-400/30',
};

const STATUSES = ['all', 'pending', 'reviewing', 'accepted', 'rejected'];

export default function AdminEnrollmentsManager() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Enrollment | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchEnrollments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from('training_enrollments')
        .select('*')
        .order('submitted_at', { ascending: false });
      if (fetchError) throw fetchError;
      setEnrollments(data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load enrollments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEnrollments(); }, [fetchEnrollments]);

  const updateStatus = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase
        .from('training_enrollments')
        .update({ status: newStatus })
        .eq('id', id);
      if (updateError) throw updateError;
      setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status: newStatus } : null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = enrollments.filter(e => {
    const matchesFilter = filter === 'all' || e.status === filter;
    const q = search.toLowerCase();
    const matchesSearch = !q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.program.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = s === 'all' ? enrollments.length : enrollments.filter(e => e.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  const programLabel = (p: string) => {
    const map: Record<string, string> = {
      uvm: 'UVM Mastery',
      arm: 'ARM Verification',
      riscv: 'RISC-V Verification',
    };
    return map[p] || p;
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">Training Enrollments</h2>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">{enrollments.length} total applications</p>
        </div>
        <button onClick={fetchEnrollments} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
          <Icon name="ArrowPathIcon" size={14} />
          Refresh
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all capitalize ${filter === s ? 'bg-primary/10 text-primary border-primary/40' : 'border-border text-muted-foreground hover:border-primary/30 hover:text-foreground'}`}
          >
            {s} <span className="ml-1 opacity-70">({counts[s]})</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by name, email, or program..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
        />
      </div>

      {error && <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-mono">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex gap-5">
          {/* Table */}
          <div className={`flex-1 overflow-x-auto ${selected ? 'hidden lg:block' : ''}`}>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground font-mono text-sm">No enrollments found.</div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Applicant</th>
                    <th className="text-left py-3 px-3 text-xs font-mono text-muted-foreground uppercase tracking-wider hidden md:table-cell">Program</th>
                    <th className="text-left py-3 px-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="text-left py-3 px-3 text-xs font-mono text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Date</th>
                    <th className="py-3 px-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(e => (
                    <tr
                      key={e.id}
                      onClick={() => setSelected(e)}
                      className={`cursor-pointer transition-colors hover:bg-muted/30 ${selected?.id === e.id ? 'bg-primary/5' : ''}`}
                    >
                      <td className="py-3 px-3">
                        <p className="font-medium text-foreground text-sm">{e.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{e.email}</p>
                      </td>
                      <td className="py-3 px-3 hidden md:table-cell">
                        <span className="text-xs font-mono text-muted-foreground">{programLabel(e.program)}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-mono capitalize ${STATUS_COLORS[e.status] || 'text-muted-foreground border-border'}`}>
                          {e.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 hidden sm:table-cell">
                        <span className="text-xs text-muted-foreground font-mono">
                          {new Date(e.submitted_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <Icon name="ChevronRightIcon" size={14} className="text-muted-foreground" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="w-full lg:w-80 flex-shrink-0 glass-dark rounded-xl border border-border p-5 space-y-4 self-start">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground text-sm">Application Detail</h3>
                <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="XMarkIcon" size={16} />
                </button>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Name</p>
                  <p className="text-sm font-medium text-foreground">{selected.name}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-sm text-foreground font-mono">{selected.email}</p>
                </div>
                {selected.phone && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Phone</p>
                    <p className="text-sm text-foreground font-mono">{selected.phone}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Program</p>
                  <p className="text-sm text-foreground">{programLabel(selected.program)}</p>
                </div>
                {selected.background && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Background</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selected.background}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Submitted</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {new Date(selected.submitted_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {['pending', 'reviewing', 'accepted', 'rejected'].map(s => (
                    <button
                      key={s}
                      disabled={selected.status === s || updating === selected.id}
                      onClick={() => updateStatus(selected.id, s)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono border capitalize transition-all disabled:opacity-40 disabled:cursor-not-allowed ${selected.status === s ? STATUS_COLORS[s] : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}
                    >
                      {updating === selected.id ? '...' : s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
