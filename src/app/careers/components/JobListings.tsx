'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

interface Job {
  id: string;
  title: string;
  dept: string;
  location: string;
  job_type: string;
  exp: string;
  description: string;
  requirements: string[];
  tags: string[];
  status: string;
}

export default function JobListings() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [applyForm, setApplyForm] = useState({ name: '', email: '', portfolio_url: '', cover_note: '' });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from('job_listings')
          .select('*')
          .eq('status', 'active')
          .order('posted_at', { ascending: false });

        if (fetchError) {
          setError('Failed to load job listings. Please try again later.');
          return;
        }
        setJobs(data || []);
      } catch {
        setError('Failed to load job listings. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setCvError(null);
    if (file) {
      const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowed.includes(file.type)) {
        setCvError('Only PDF or Word documents are accepted.');
        setCvFile(null);
        e.target.value = '';
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setCvError('File size must be under 10 MB.');
        setCvFile(null);
        e.target.value = '';
        return;
      }
    }
    setCvFile(file);
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyJob) return;

    if (!cvFile) {
      setCvError('Please upload your CV to proceed.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setCvError(null);

    try {
      const supabase = createClient();

      // Upload CV to Supabase Storage
      const fileExt = cvFile.name.split('.').pop();
      const fileName = `${applyJob.id}_${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('cv-uploads')
        .upload(fileName, cvFile, { upsert: false });

      if (uploadError) {
        setSubmitError('Failed to upload CV. Please try again.');
        setSubmitting(false);
        return;
      }

      // Insert application with cv_url (storage path)
      const { error: insertError } = await supabase
        .from('job_applications')
        .insert({
          job_id: applyJob.id,
          job_title: applyJob.title,
          name: applyForm.name,
          email: applyForm.email,
          portfolio_url: applyForm.portfolio_url,
          cover_note: applyForm.cover_note,
          cv_url: fileName,
        });

      if (insertError) {
        // Clean up uploaded file on DB error
        await supabase.storage.from('cv-uploads').remove([fileName]);
        setSubmitError('Failed to submit application. Please try again.');
        setSubmitting(false);
        return;
      }

      const params = new URLSearchParams({
        type: 'application',
        name: applyForm.name,
        email: applyForm.email,
        role: applyJob.title,
      });
      router.push(`/confirmation?${params.toString()}`);
    } catch {
      setSubmitError('Failed to submit application. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-card border-t border-border" id="jobs">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Open Positions</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            {loading ? (
              <span className="text-gradient-cyan">—</span>
            ) : (
              <span className="text-gradient-cyan">{jobs.length}</span>
            )}{' '}
            Roles Available
          </h2>
        </div>

        {loading && (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-10 text-red-400 font-mono text-sm">{error}</div>
        )}

        {!loading && !error && (
          <div className="space-y-3 max-w-4xl mx-auto">
            {jobs.map((job) => (
              <div key={job.id} className={`glass-dark rounded-xl border transition-all duration-300 overflow-hidden ${selected === job.id ? 'border-primary/50' : 'border-border hover:border-primary/30'}`}>
                <button
                  onClick={() => setSelected(selected === job.id ? null : job.id)}
                  className="w-full flex flex-col md:flex-row md:items-center justify-between p-5 text-left gap-3"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground text-base">{job.title}</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1"><Icon name="BriefcaseIcon" size={12} />{job.dept}</span>
                      <span className="flex items-center gap-1"><Icon name="MapPinIcon" size={12} />{job.location}</span>
                      <span className="flex items-center gap-1"><Icon name="ClockIcon" size={12} />{job.exp}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="flex gap-1.5">
                      {job.tags?.slice(0, 2).map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground font-mono hidden md:inline">{t}</span>
                      ))}
                    </div>
                    <Icon name="ChevronDownIcon" size={16} className={`text-muted-foreground transition-transform ${selected === job.id ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {selected === job.id && (
                  <div className="px-5 pb-5 border-t border-border pt-5">
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{job.description}</p>
                    <div className="mb-4">
                      <span className="text-xs font-mono uppercase tracking-wider text-primary block mb-2">Requirements</span>
                      <ul className="space-y-1.5">
                        {job.requirements?.map((r) => (
                          <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Icon name="CheckCircleIcon" size={14} className="text-primary flex-shrink-0 mt-0.5" variant="solid" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => { setApplyJob(job); setSubmitError(null); setCvFile(null); setCvError(null); setApplyForm({ name: '', email: '', portfolio_url: '', cover_note: '' }); }}
                      className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors"
                    >
                      Apply for This Role
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Apply Modal */}
        {applyJob !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(6,13,31,0.85)', backdropFilter: 'blur(16px)' }}>
            <div className="glass-dark rounded-2xl border border-primary/30 p-8 w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setApplyJob(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
              <h3 className="text-lg font-bold text-foreground mb-1">Apply Now</h3>
              <p className="text-xs text-muted-foreground font-mono mb-6">{applyJob.title}</p>
              {submitError && (
                <p className="text-red-400 text-xs font-mono mb-4">{submitError}</p>
              )}
              <form onSubmit={handleApply} className="space-y-4">
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Full Name *</label>
                  <input type="text" required value={applyForm.name} onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Email *</label>
                  <input type="email" required value={applyForm.email} onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">LinkedIn / Portfolio URL</label>
                  <input type="url" value={applyForm.portfolio_url} onChange={(e) => setApplyForm({ ...applyForm, portfolio_url: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors" placeholder="https://linkedin.com/in/yourprofile" />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Cover Note</label>
                  <textarea rows={3} value={applyForm.cover_note} onChange={(e) => setApplyForm({ ...applyForm, cover_note: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none" placeholder="Briefly tell us why you are a great fit..." />
                </div>
                {/* CV Upload */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Upload CV *</label>
                  <label
                    htmlFor="cv-upload"
                    className={`flex flex-col items-center justify-center w-full px-4 py-5 rounded-sm border-2 border-dashed cursor-pointer transition-colors ${cvFile ? 'border-primary/60 bg-primary/5' : 'border-border hover:border-primary/40 bg-input'}`}
                  >
                    {cvFile ? (
                      <div className="flex items-center gap-2 text-sm text-primary font-mono">
                        <Icon name="DocumentIcon" size={16} />
                        <span className="truncate max-w-xs">{cvFile.name}</span>
                        <button
                          type="button"
                          onClick={(e) => { e.preventDefault(); setCvFile(null); setCvError(null); }}
                          className="ml-1 text-muted-foreground hover:text-red-400 transition-colors"
                          aria-label="Remove file"
                        >
                          <Icon name="XMarkIcon" size={14} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <Icon name="ArrowUpTrayIcon" size={20} className="text-muted-foreground" />
                        <span className="text-xs text-muted-foreground font-mono">Click to upload PDF or Word document</span>
                        <span className="text-xs text-muted-foreground/60 font-mono">Max 10 MB</span>
                      </div>
                    )}
                    <input
                      id="cv-upload"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleCvChange}
                      className="hidden"
                    />
                  </label>
                  {cvError && <p className="text-red-400 text-xs font-mono mt-1.5">{cvError}</p>}
                </div>
                <button type="submit" disabled={submitting} className="w-full py-3 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </span>
                  ) : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}