'use client';
import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { createClient } from '@/lib/supabase/client';

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  img: string;
  tags: string[];
  linkedin_url: string;
  twitter_url: string;
  github_url: string;
  display_order: number;
  is_active: boolean;
};

const emptyMember = (): Omit<TeamMember, 'id'> => ({
  name: '',
  role: '',
  bio: '',
  img: '',
  tags: [],
  linkedin_url: '',
  twitter_url: '',
  github_url: '',
  display_order: 0,
  is_active: true,
});

export default function AdminTeamManager() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);

  const supabase = createClient();

  const fetchTeam = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('team_members')
        .select('*')
        .order('display_order', { ascending: true });
      if (fetchError) throw fetchError;
      setTeam(data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load team members');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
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
          .from('team_members')
          .insert(insertData);
        if (insertError) throw insertError;
      } else {
        const { id, ...updateData } = editing;
        const { error: updateError } = await supabase
          .from('team_members')
          .update(updateData)
          .eq('id', id);
        if (updateError) throw updateError;
      }
      await fetchTeam();
      setEditing(null);
      setShowForm(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save team member');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      const { error: deleteError } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);
      if (deleteError) throw deleteError;
      setTeam((prev) => prev.filter((m) => m.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete team member');
    }
  };

  const openNew = () => {
    setEditing({ id: '', ...emptyMember() });
    setIsNew(true);
    setShowForm(true);
  };

  const openEdit = (m: TeamMember) => {
    setEditing({ ...m });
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
          <h2 className="text-lg font-bold text-foreground">{isNew ? 'Add Team Member' : 'Edit Member'}</h2>
        </div>
        {error && (
          <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">{error}</div>
        )}
        <div className="glass-dark rounded-xl p-6 border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Name', key: 'name', placeholder: 'Full Name' },
              { label: 'Role', key: 'role', placeholder: 'Job Title' },
              { label: 'Photo URL', key: 'img', placeholder: 'https://...' },
              { label: 'LinkedIn URL', key: 'linkedin_url', placeholder: 'https://linkedin.com/in/...' },
              { label: 'Twitter URL', key: 'twitter_url', placeholder: 'https://twitter.com/...' },
              { label: 'GitHub URL', key: 'github_url', placeholder: 'https://github.com/...' },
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
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Bio</label>
            <textarea
              rows={3}
              value={editing.bio}
              onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Expertise Tags (comma separated)</label>
            <input
              type="text"
              value={editing.tags.join(', ')}
              onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Display Order</label>
              <input
                type="number"
                value={editing.display_order}
                onChange={(e) => setEditing({ ...editing, display_order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="is_active"
                checked={editing.is_active}
                onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
                className="w-4 h-4 accent-primary"
              />
              <label htmlFor="is_active" className="text-sm text-foreground font-mono">Active (visible on site)</label>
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
          {loading ? 'Loading...' : `${team.length} team members`}
        </p>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors"
        >
          <Icon name="PlusIcon" size={14} /> Add Member
        </button>
      </div>
      {error && (
        <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">{error}</div>
      )}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass-dark rounded-xl p-5 border border-border animate-pulse h-24" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {team.map((m) => (
            <div key={m.id} className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300 flex gap-4">
              <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                {m.img ? (
                  <AppImage src={m.img} alt={`${m.name} profile photo`} width={56} height={56} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Icon name="UserIcon" size={24} className="text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-foreground text-sm truncate">{m.name}</h3>
                  {!m.is_active && (
                    <span className="text-xs px-1.5 py-0.5 rounded border border-yellow-500/30 text-yellow-400 font-mono flex-shrink-0">inactive</span>
                  )}
                </div>
                <p className="text-xs text-primary font-mono mb-1 truncate">{m.role}</p>
                <div className="flex flex-wrap gap-1">
                  {m.tags?.map((t) => (
                    <span key={t} className="text-xs px-1.5 py-0.5 rounded border border-border text-muted-foreground font-mono">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1 flex-shrink-0">
                <button
                  onClick={() => openEdit(m)}
                  className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded hover:bg-primary/10"
                >
                  <Icon name="PencilSquareIcon" size={14} />
                </button>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded hover:bg-red-500/10"
                >
                  <Icon name="TrashIcon" size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
