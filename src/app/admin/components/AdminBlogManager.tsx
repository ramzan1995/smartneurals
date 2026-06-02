'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

type Post = {
  id: string;
  title: string;
  slug: string;
  author: string;
  authorRole: string;
  authorBio: string;
  category: string;
  tags: string[];
  status: 'published' | 'draft';
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
};

const categories = ['UVM', 'RISC-V', 'Automotive', 'Methodology', 'Training', 'Industry News', 'Semiconductor Physics', 'Memory', 'Low Power', 'Protocols', 'AI Hardware'];

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export default function AdminBlogManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Post | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const supabase = createClient();

  const emptyPost: Post = {
    id: '',
    title: '',
    slug: '',
    author: '',
    authorRole: '',
    authorBio: '',
    category: '',
    tags: [],
    status: 'draft',
    date: new Date().toISOString().split('T')[0],
    readTime: '',
    excerpt: '',
    content: '',
  };

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('blog_posts')
        .select('*')
        .order('date', { ascending: false });

      if (fetchError) {
        setError(fetchError.message);
        return;
      }

      const mapped: Post[] = (data || []).map((row) => ({
        id: row.id,
        title: row.title,
        slug: row.slug,
        author: row.author,
        authorRole: row.author_role,
        authorBio: row.author_bio,
        category: row.category,
        tags: row.tags || [],
        status: row.status as 'published' | 'draft',
        date: row.date,
        readTime: row.read_time,
        excerpt: row.excerpt,
        content: row.content,
      }));
      setPosts(mapped);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.author.trim()) {
      setError('Title and Author are required.');
      return;
    }
    setSaving(true);
    setError(null);

    const slug = editing.slug.trim() || generateSlug(editing.title);

    const payload = {
      title: editing.title,
      slug,
      author: editing.author,
      author_role: editing.authorRole,
      author_bio: editing.authorBio,
      category: editing.category,
      tags: editing.tags,
      status: editing.status,
      date: editing.date,
      read_time: editing.readTime,
      excerpt: editing.excerpt,
      content: editing.content,
    };

    try {
      if (editing.id) {
        // Update existing
        const { error: updateError } = await supabase
          .from('blog_posts')
          .update(payload)
          .eq('id', editing.id);

        if (updateError) {
          setError(updateError.message);
          setSaving(false);
          return;
        }
      } else {
        // Insert new
        const { error: insertError } = await supabase
          .from('blog_posts')
          .insert(payload);

        if (insertError) {
          setError(insertError.message);
          setSaving(false);
          return;
        }
      }

      await fetchPosts();
      setEditing(null);
      setShowForm(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    setError(null);
    try {
      const { error: deleteError } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);

      if (deleteError) {
        setError(deleteError.message);
        return;
      }
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete post');
    }
  };

  const filtered = posts.filter(
    (p) =>
      (p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.author.toLowerCase().includes(search.toLowerCase())) &&
      (!filterCat || p.category === filterCat)
  );

  if (showForm && editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setShowForm(false); setEditing(null); setError(null); }}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name="ArrowLeftIcon" size={20} />
          </button>
          <h2 className="text-lg font-bold text-foreground">
            {editing.id ? 'Edit Post' : 'New Blog Post'}
          </h2>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">
            {error}
          </div>
        )}

        <div className="glass-dark rounded-xl p-6 border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Title *</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: generateSlug(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Slug</label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="auto-generated from title"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Author *</label>
              <input
                type="text"
                value={editing.author}
                onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Author Role</label>
              <input
                type="text"
                value={editing.authorRole}
                onChange={(e) => setEditing({ ...editing, authorRole: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              >
                <option value="">Select category</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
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
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Read Time</label>
              <input
                type="text"
                value={editing.readTime}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                placeholder="e.g. 8 min read"
                className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Author Bio</label>
            <textarea
              rows={2}
              value={editing.authorBio}
              onChange={(e) => setEditing({ ...editing, authorBio: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Tags (comma separated)</label>
            <input
              type="text"
              value={editing.tags.join(', ')}
              onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              placeholder="UVM, SystemVerilog, Advanced"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Excerpt</label>
            <textarea
              rows={3}
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Content (Markdown)</label>
            <textarea
              rows={12}
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Write your article content in Markdown..."
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving && <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />}
              {saving ? 'Saving...' : 'Save Post'}
            </button>
            <button
              onClick={() => { setShowForm(false); setEditing(null); setError(null); }}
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
      {error && (
        <div className="px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">
          {error}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Icon name="MagnifyingGlassIcon" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
            />
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
          >
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button
          onClick={() => { setEditing({ ...emptyPost }); setShowForm(true); setError(null); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors flex-shrink-0"
        >
          <Icon name="PlusIcon" size={14} /> New Post
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 gap-3 text-muted-foreground font-mono text-sm">
          <span className="w-4 h-4 border border-primary border-t-transparent rounded-full animate-spin" />
          Loading posts...
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => (
            <div
              key={post.id}
              className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground text-sm">{post.title}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                      post.status === 'published' ?'bg-green-500/15 text-green-400 border border-green-500/30' :'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {post.tags?.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => { setEditing(post); setShowForm(true); setError(null); }}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10"
                >
                  <Icon name="PencilSquareIcon" size={16} />
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                >
                  <Icon name="TrashIcon" size={16} />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && !loading && (
            <div className="text-center py-12 text-muted-foreground font-mono text-sm">
              No posts found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}