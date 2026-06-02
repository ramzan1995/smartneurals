'use client';
import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

type CaseStudy = {
  id: string;
  title: string;
  client: string;
  category: string;
  outcome: string;
  description: string;
  testimonial: string;
  testimonial_author: string;
  tags: string[];
  service_link: string;
  status: 'published' | 'draft';
  display_order: number;
};

const emptyCaseStudy = (): Omit<CaseStudy, 'id'> => ({
  title: '',
  client: '',
  category: '',
  outcome: '',
  description: '',
  testimonial: '',
  testimonial_author: '',
  tags: [],
  service_link: '',
  status: 'draft',
  display_order: 0,
});

export default function AdminCaseStudiesManager() {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [editing, setEditing] = useState<CaseStudy | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);

  const supabase = createClient();

  const fetchCases = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('case_studies')
        .select('*')
        .order('display_order', { ascending: true });
      if (fetchError) throw fetchError;
      setCases(data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load case studies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      if (isNew) {
        const { id: _id, ...insertData } = editing;
        const { error: insertError } = await supabase
          .from('case_studies')
          .insert(insertData);
        if (insertError) throw insertError;
      } else {
        const { id, ...updateData } = editing;
        const { error: updateError } = await supabase
          .from('case_studies')
          .update(updateData)
          .eq('id', id);
        if (updateError) throw updateError;
      }
      await fetchCases();
      setEditing(null);
      setShowForm(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save case study');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      const { error: deleteError } = await supabase
        .from('case_studies')
        .delete()
        .eq('id', id);
      if (deleteError) throw deleteError;
      setCases((prev) => prev.filter((c) => c.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete case study');
    }
  };

  const openNew = () => {
    setEditing({ id: '', ...emptyCaseStudy() });
    setIsNew(true);
    setShowForm(true);
  };

  const openEdit = (c: CaseStudy) => {
    setEditing({ ...c });
    setIsNew(false);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditing(null);
    setError(null);
  };

  if (showForm && editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={handleCancel} className="text-muted-foreground hover:text-foreground">
            <Icon name="ArrowLeftIcon" size={20} />
          </button>
          <h2 className="text-lg font-bold text-foreground">{isNew ? 'New Case Study' : 'Edit Case Study'}</h2>
        </div>
        {error && (
          <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">{error}</div>
        )}
        <div className="glass-dark rounded-xl p-6 border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Project Title', key: 'title', placeholder: 'AI Accelerator Verification' },
              { label: 'Client', key: 'client', placeholder: 'Client name (can be anonymous)' },
              { label: 'Category / Service', key: 'category', placeholder: 'VaaS / RISC-V Lab / ISO 26262' },
              { label: 'Outcome', key: 'outcome', placeholder: '98.7% coverage in 12 weeks' },
              { label: 'Service Link', key: 'service_link', placeholder: '/services#vaas' },
              { label: 'Testimonial Author', key: 'testimonial_author', placeholder: 'VP Engineering, Client Name' },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">{f.label}</label>
                <input
                  type="text"
                  value={(editing as Record<string, unknown>)[f.key] as string}
                  onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                  placeholder={f.placeholder}
                />
              </div>
            ))}
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Project Description</label>
            <textarea
              rows={3}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Detailed description of the project and approach..."
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Client Testimonial</label>
            <textarea
              rows={2}
              value={editing.testimonial}
              onChange={(e) => setEditing({ ...editing, testimonial: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Quote from the client..."
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Tags (comma separated)</label>
            <input
              type="text"
              value={editing.tags.join(', ')}
              onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Status</label>
              <select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value as 'published' | 'draft' })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Display Order</label>
              <input
                type="number"
                value={editing.display_order}
                onChange={(e) => setEditing({ ...editing, display_order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-border text-muted-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground font-mono">
          {loading ? 'Loading...' : `${cases.length} case studies`}
        </p>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors"
        >
          <Icon name="PlusIcon" size={14} /> Add Case Study
        </button>
      </div>
      {error && (
        <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">{error}</div>
      )}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass-dark rounded-xl p-5 border border-border animate-pulse h-20" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {cases.map((c) => (
            <div key={c.id} className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground text-sm">{c.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${c.status === 'published' ? 'bg-green-500/15 text-green-400 border border-green-500/30' : 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'}`}>
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">{c.client} · {c.category}</p>
                <p className="text-xs text-primary mt-1">{c.outcome}</p>
                {c.testimonial && (
                  <p className="text-xs text-muted-foreground mt-1 italic truncate">"{c.testimonial}"</p>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => openEdit(c)}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10"
                >
                  <Icon name="PencilSquareIcon" size={16} />
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="p-2 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                >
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