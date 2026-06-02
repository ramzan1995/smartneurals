'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

type Job = {
  id: string;
  title: string;
  dept: string;
  location: string;
  job_type: string;
  exp: string;
  description: string;
  requirements: string[];
  tags: string[];
  status: 'active' | 'closed';
  posted_at: string;
};

type Application = {
  id: string;
  job_id: string;
  job_title: string;
  name: string;
  email: string;
  portfolio_url: string;
  cover_note: string;
  cv_url: string;
  status: 'new' | 'reviewing' | 'shortlisted' | 'rejected';
  submitted_at: string;
};

type View = 'jobs' | 'applications' | 'form';

const emptyJob: Omit<Job, 'id'> = {
  title: '', dept: '', location: '', job_type: 'Full-time', exp: '',
  description: '', requirements: [], tags: [], status: 'active',
  posted_at: new Date().toISOString().split('T')[0],
};

export default function AdminJobsManager() {
  const [view, setView] = useState<View>('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApps, setLoadingApps] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Partial<Job> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');

  const supabase = createClient();

  const fetchJobs = useCallback(async () => {
    setLoadingJobs(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('job_listings')
        .select('*')
        .order('posted_at', { ascending: false });
      if (fetchError) { setError(fetchError.message); return; }
      setJobs(data || []);
    } catch {
      setError('Failed to load jobs.');
    } finally {
      setLoadingJobs(false);
    }
  }, []);

  const fetchApplications = useCallback(async () => {
    setLoadingApps(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('job_applications')
        .select('*')
        .order('submitted_at', { ascending: false });
      if (fetchError) { setError(fetchError.message); return; }
      setApplications(data || []);
    } catch {
      setError('Failed to load applications.');
    } finally {
      setLoadingApps(false);
    }
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleViewApplications = () => {
    setView('applications');
    fetchApplications();
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      if (isNew) {
        const { error: insertError } = await supabase
          .from('job_listings')
          .insert({ ...emptyJob, ...editing });
        if (insertError) { setError(insertError.message); return; }
      } else {
        const { error: updateError } = await supabase
          .from('job_listings')
          .update({ ...editing })
          .eq('id', editing.id!);
        if (updateError) { setError(updateError.message); return; }
      }
      await fetchJobs();
      setEditing(null);
      setView('jobs');
    } catch {
      setError('Failed to save job.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('job_listings')
        .delete()
        .eq('id', id);
      if (deleteError) { setError(deleteError.message); return; }
      setJobs(prev => prev.filter(j => j.id !== id));
    } catch {
      setError('Failed to delete job.');
    }
  };

  const handleUpdateAppStatus = async (appId: string, status: Application['status']) => {
    try {
      const { error: updateError } = await supabase
        .from('job_applications')
        .update({ status })
        .eq('id', appId);
      if (updateError) { setError(updateError.message); return; }
      setApplications(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
    } catch {
      setError('Failed to update application status.');
    }
  };

  const handleDownloadCv = async (cvUrl: string, applicantName: string) => {
    try {
      const supabase = createClient();
      const { data, error } = await supabase.storage
        .from('cv-uploads')
        .createSignedUrl(cvUrl, 60);
      if (error || !data?.signedUrl) {
        setError('Failed to generate CV download link.');
        return;
      }
      const link = document.createElement('a');
      link.href = data.signedUrl;
      link.download = `CV_${applicantName.replace(/\s+/g, '_')}.${cvUrl.split('.').pop()}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setError('Failed to download CV.');
    }
  };

  const filteredApps = selectedJobFilter === 'all'
    ? applications
    : applications.filter(a => a.job_id === selectedJobFilter);

  // ── Form View ──────────────────────────────────────────────
  if (view === 'form' && editing !== null) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => { setView('jobs'); setEditing(null); }} className="text-muted-foreground hover:text-foreground">
            <Icon name="ArrowLeftIcon" size={20} />
          </button>
          <h2 className="text-lg font-bold text-foreground">{isNew ? 'New Job Listing' : 'Edit Job'}</h2>
        </div>
        {error && <p className="text-red-400 text-xs font-mono">{error}</p>}
        <div className="glass-dark rounded-xl p-6 border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Job Title', key: 'title', placeholder: 'Senior Verification Engineer' },
              { label: 'Department', key: 'dept', placeholder: 'Verification Services' },
              { label: 'Location', key: 'location', placeholder: 'Kochi / Remote' },
              { label: 'Experience', key: 'exp', placeholder: '3–6 years' },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">{field.label}</label>
                <input type="text" value={(editing as Record<string, unknown>)[field.key] as string || ''}
                  onChange={(e) => setEditing({ ...editing, [field.key]: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                  placeholder={field.placeholder} />
              </div>
            ))}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Status</label>
              <select value={editing.status || 'active'} onChange={(e) => setEditing({ ...editing, status: e.target.value as 'active' | 'closed' })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Employment Type</label>
              <select value={editing.job_type || 'Full-time'} onChange={(e) => setEditing({ ...editing, job_type: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Description</label>
            <textarea rows={3} value={editing.description || ''} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Role description..." />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Requirements (one per line)</label>
            <textarea rows={4} value={(editing.requirements || []).join('\n')}
              onChange={(e) => setEditing({ ...editing, requirements: e.target.value.split('\n').filter(Boolean) })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="4+ years UVM/SystemVerilog&#10;Coverage closure methodology" />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Tags (comma-separated)</label>
            <input type="text" value={(editing.tags || []).join(', ')}
              onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              placeholder="UVM, SystemVerilog, Coverage" />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving}
              className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-60">
              {saving ? 'Saving…' : 'Save Job'}
            </button>
            <button onClick={() => { setView('jobs'); setEditing(null); }}
              className="px-6 py-2.5 border border-border text-muted-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:text-foreground transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Applications View ──────────────────────────────────────
  if (view === 'applications') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={() => setView('jobs')} className="text-muted-foreground hover:text-foreground">
            <Icon name="ArrowLeftIcon" size={20} />
          </button>
          <h2 className="text-lg font-bold text-foreground flex-1">Job Applications</h2>
          <select value={selectedJobFilter} onChange={(e) => setSelectedJobFilter(e.target.value)}
            className="px-3 py-1.5 rounded-sm border border-border bg-input text-foreground text-xs font-mono focus:outline-none focus:border-primary transition-colors">
            <option value="all">All Positions</option>
            {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
          </select>
        </div>
        {error && <p className="text-red-400 text-xs font-mono">{error}</p>}
        {loadingApps ? (
          <div className="flex justify-center py-12">
            <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground font-mono text-sm">No applications yet.</div>
        ) : (
          <div className="space-y-3">
            {filteredApps.map((app) => (
              <div key={app.id} className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground text-sm">{app.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-mono border ${
                        app.status === 'new' ? 'bg-blue-500/15 text-blue-400 border-blue-500/30' :
                        app.status === 'reviewing' ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30' :
                        app.status === 'shortlisted'? 'bg-green-500/15 text-green-400 border-green-500/30' : 'bg-red-500/15 text-red-400 border-red-500/30'
                      }`}>{app.status}</span>
                    </div>
                    <p className="text-xs text-primary font-mono mb-1">{app.job_title}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1"><Icon name="EnvelopeIcon" size={11} />{app.email}</span>
                      {app.portfolio_url && (
                        <a href={app.portfolio_url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1 text-primary hover:underline">
                          <Icon name="LinkIcon" size={11} />Portfolio
                        </a>
                      )}
                      {app.cv_url && (
                        <button
                          type="button"
                          onClick={() => handleDownloadCv(app.cv_url, app.name)}
                          className="flex items-center gap-1 text-primary hover:underline font-mono text-xs"
                        >
                          <Icon name="DocumentArrowDownIcon" size={11} />Download CV
                        </button>
                      )}
                      <span className="flex items-center gap-1"><Icon name="CalendarIcon" size={11} />{new Date(app.submitted_at).toLocaleDateString()}</span>
                    </div>
                    {app.cover_note && (
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">{app.cover_note}</p>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    <select value={app.status} onChange={(e) => handleUpdateAppStatus(app.id, e.target.value as Application['status'])}
                      className="px-3 py-1.5 rounded-sm border border-border bg-input text-foreground text-xs font-mono focus:outline-none focus:border-primary transition-colors">
                      <option value="new">New</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── Jobs List View ─────────────────────────────────────────
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground font-mono">{jobs.filter(j => j.status === 'active').length} active positions</p>
          <button onClick={handleViewApplications}
            className="flex items-center gap-1.5 text-xs font-mono text-primary hover:text-accent transition-colors">
            <Icon name="InboxIcon" size={14} />
            View Applications ({applications.length || '…'})
          </button>
        </div>
        <button onClick={() => { setEditing({ ...emptyJob }); setIsNew(true); setView('form'); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors">
          <Icon name="PlusIcon" size={14} /> Post Job
        </button>
      </div>
      {error && <p className="text-red-400 text-xs font-mono">{error}</p>}
      {loadingJobs ? (
        <div className="flex justify-center py-12">
          <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div key={job.id} className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground text-sm">{job.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${job.status === 'active' ? 'bg-green-500/15 text-green-400 border border-green-500/30' : 'bg-red-500/15 text-red-400 border border-red-500/30'}`}>{job.status}</span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-mono">
                  <span>{job.dept}</span><span>·</span><span>{job.location}</span><span>·</span><span>{job.exp}</span>
                </div>
                <p className="text-xs text-primary font-mono mt-1">Posted {job.posted_at}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => { setEditing(job); setIsNew(false); setView('form'); }} className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
                  <Icon name="PencilSquareIcon" size={16} />
                </button>
                <button onClick={() => handleDelete(job.id)} className="p-2 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
                  <Icon name="TrashIcon" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}