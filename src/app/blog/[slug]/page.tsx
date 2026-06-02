'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { articleSchema } from '@/lib/schemas';

interface Post {
  id: string;
  slug: string;
  title: string;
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
}

interface Comment {
  id: string;
  name: string;
  date: string;
  text: string;
  initials: string;
  parentId: string | null;
  replies?: Comment[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;
  let keyCounter = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={keyCounter++} className="text-2xl font-bold text-foreground mt-10 mb-4">
          {line.slice(3)}
        </h2>
      );
      i++;
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={keyCounter++} className="text-xl font-bold text-foreground mt-8 mb-3">
          {line.slice(4)}
        </h3>
      );
      i++;
    } else if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <div key={keyCounter++} className="my-6 rounded-lg overflow-hidden border border-border">
          {lang && (
            <div className="px-4 py-2 bg-muted/30 border-b border-border text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {lang}
            </div>
          )}
          <pre className="p-4 bg-muted/10 overflow-x-auto text-sm font-mono text-foreground/90 leading-relaxed">
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>
      );
      i++;
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={keyCounter++} className="my-4 space-y-2 pl-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-muted-foreground font-mono text-sm leading-relaxed">
              <span className="text-primary mt-1.5 flex-shrink-0">▸</span>
              <span dangerouslySetInnerHTML={{ __html: item.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono">$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground font-bold">$1</strong>') }} />
            </li>
          ))}
        </ul>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={keyCounter++} className="my-4 space-y-2 pl-4 list-decimal list-inside">
          {items.map((item, idx) => (
            <li key={idx} className="text-muted-foreground font-mono text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: item.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono">$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground font-bold">$1</strong>') }}
            />
          ))}
        </ol>
      );
    } else if (line.trim() === '') {
      i++;
    } else {
      elements.push(
        <p key={keyCounter++} className="text-muted-foreground font-mono text-sm leading-relaxed my-3"
          dangerouslySetInnerHTML={{ __html: line.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono">$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground font-bold">$1</strong>') }}
        />
      );
      i++;
    }
  }

  return elements;
}

// Build a simple browser fingerprint for reaction deduplication
function getFingerprint(): string {
  if (typeof window === 'undefined') return 'ssr';
  const stored = localStorage.getItem('sns_fp');
  if (stored) return stored;
  const fp = Math.random().toString(36).slice(2) + Date.now().toString(36);
  localStorage.setItem('sns_fp', fp);
  return fp;
}

// ── Comment Form ──────────────────────────────────────────────────────────────
interface CommentFormProps {
  postId: string | null;
  slug: string;
  parentId?: string | null;
  parentAuthor?: string;
  onSuccess: () => void;
  onCancel?: () => void;
  compact?: boolean;
}

function CommentForm({ postId, slug, parentId = null, parentAuthor, onSuccess, onCancel, compact }: CommentFormProps) {
  const [form, setForm] = useState({ name: '', email: '', text: '' });
  const [errors, setErrors] = useState<{ name?: string; text?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; text?: string } = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.text.trim() || form.text.trim().length < 10) newErrors.text = 'Comment must be at least 10 characters.';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    setSubmitting(true);
    setSubmitError('');
    const supabase = createClient();
    const { error } = await supabase.from('blog_comments').insert({
      post_id: postId ?? null,
      post_slug: slug,
      author_name: form.name.trim(),
      author_email: form.email.trim() || null,
      body: form.text.trim(),
      parent_id: parentId ?? null,
      is_approved: false,
      is_flagged: false,
    });

    if (error) {
      setSubmitError('Failed to submit. Please try again.');
      setSubmitting(false);
      return;
    }

    setForm({ name: '', email: '', text: '' });
    setErrors({});
    setSubmitted(true);
    setSubmitting(false);
    setTimeout(() => { setSubmitted(false); onSuccess(); }, 3000);
  };

  if (submitted) {
    return (
      <div className="px-4 py-3 rounded-sm border border-green-500/30 bg-green-500/10 text-green-400 text-sm font-mono flex items-center gap-2">
        <Icon name="CheckCircleIcon" size={15} />
        {parentId ? 'Reply submitted!' : 'Comment submitted!'} It will appear after moderation review.
      </div>
    );
  }

  return (
    <div className={compact ? '' : 'glass-dark rounded-xl border border-border p-6'}>
      {!compact && (
        <>
          <h3 className="text-sm font-bold text-foreground mb-1">Leave a Comment</h3>
          <p className="text-xs font-mono text-muted-foreground mb-4">Comments are reviewed before publishing.</p>
        </>
      )}
      {parentAuthor && (
        <p className="text-xs font-mono text-primary mb-3 flex items-center gap-1.5">
          <Icon name="ArrowUturnLeftIcon" size={12} />
          Replying to <span className="font-bold">{parentAuthor}</span>
        </p>
      )}
      {submitError && (
        <div className="mb-4 px-4 py-3 rounded-sm border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">
          {submitError}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">
              Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: undefined }); }}
              placeholder="Your name"
              className={`w-full px-4 py-2.5 rounded-sm border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors ${errors.name ? 'border-red-500/60' : 'border-border'}`}
            />
            {errors.name && <p className="text-xs text-red-400 font-mono mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">
              Email <span className="text-muted-foreground/50">(optional)</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">
            {parentId ? 'Reply' : 'Comment'} <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={compact ? 3 : 4}
            value={form.text}
            onChange={(e) => { setForm({ ...form, text: e.target.value }); setErrors({ ...errors, text: undefined }); }}
            placeholder={parentId ? 'Write your reply…' : 'Share your thoughts, questions, or feedback…'}
            className={`w-full px-4 py-2.5 rounded-sm border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none ${errors.text ? 'border-red-500/60' : 'border-border'}`}
          />
          {errors.text && <p className="text-xs text-red-400 font-mono mt-1">{errors.text}</p>}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <span className="w-3 h-3 border border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <Icon name="PaperAirplaneIcon" size={13} />
                {parentId ? 'Post Reply' : 'Post Comment'}
              </>
            )}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// ── Single Comment (with replies) ─────────────────────────────────────────────
interface CommentItemProps {
  comment: Comment;
  postId: string | null;
  slug: string;
  depth?: number;
  onRefresh: () => void;
}

function CommentItem({ comment, postId, slug, depth = 0, onRefresh }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);

  return (
    <div className={depth > 0 ? 'ml-8 mt-3' : ''}>
      <div className="glass-dark rounded-xl border border-border p-5 flex gap-4">
        <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-primary">{comment.initials}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-bold text-foreground">{comment.name}</span>
            <span className="text-xs font-mono text-muted-foreground">{formatDate(comment.date)}</span>
            {depth > 0 && (
              <span className="text-xs font-mono text-primary/60 flex items-center gap-1">
                <Icon name="ArrowUturnLeftIcon" size={10} /> reply
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground font-mono leading-relaxed">{comment.text}</p>
          {depth === 0 && (
            <button
              onClick={() => setShowReplyForm((v) => !v)}
              className="mt-3 flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon name="ChatBubbleLeftIcon" size={12} />
              {showReplyForm ? 'Cancel reply' : 'Reply'}
            </button>
          )}
        </div>
      </div>

      {showReplyForm && (
        <div className="ml-8 mt-3 glass-dark rounded-xl border border-border/60 p-5">
          <CommentForm
            postId={postId}
            slug={slug}
            parentId={comment.id}
            parentAuthor={comment.name}
            onSuccess={() => { setShowReplyForm(false); onRefresh(); }}
            onCancel={() => setShowReplyForm(false)}
            compact
          />
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-3 mt-3">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              postId={postId}
              slug={slug}
              depth={depth + 1}
              onRefresh={onRefresh}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Reactions Bar ─────────────────────────────────────────────────────────────
const REACTIONS = [
  { type: 'like', emoji: '👍', label: 'Like' },
  { type: 'insightful', emoji: '💡', label: 'Insightful' },
  { type: 'love', emoji: '❤️', label: 'Love' },
  { type: 'celebrate', emoji: '🎉', label: 'Celebrate' },
];

interface ReactionsBarProps {
  slug: string;
}

function ReactionsBar({ slug }: ReactionsBarProps) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [myReactions, setMyReactions] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [fingerprint, setFingerprint] = useState('');

  useEffect(() => {
    setFingerprint(getFingerprint());
  }, []);

  const fetchReactions = useCallback(async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from('blog_reactions')
      .select('reaction_type, fingerprint')
      .eq('post_slug', slug);

    if (data) {
      const c: Record<string, number> = {};
      const mine = new Set<string>();
      const fp = getFingerprint();
      data.forEach((r) => {
        c[r.reaction_type] = (c[r.reaction_type] || 0) + 1;
        if (r.fingerprint === fp) mine.add(r.reaction_type);
      });
      setCounts(c);
      setMyReactions(mine);
    }
    setLoading(false);
  }, [slug]);

  useEffect(() => {
    fetchReactions();
  }, [fetchReactions]);

  const toggleReaction = async (type: string) => {
    if (!fingerprint) return;
    const supabase = createClient();
    const isActive = myReactions.has(type);

    // Optimistic update
    setCounts((prev) => ({ ...prev, [type]: Math.max(0, (prev[type] || 0) + (isActive ? -1 : 1)) }));
    setMyReactions((prev) => {
      const next = new Set(prev);
      isActive ? next.delete(type) : next.add(type);
      return next;
    });

    if (isActive) {
      await supabase
        .from('blog_reactions')
        .delete()
        .eq('post_slug', slug)
        .eq('reaction_type', type)
        .eq('fingerprint', fingerprint);
    } else {
      await supabase.from('blog_reactions').insert({
        post_slug: slug,
        reaction_type: type,
        fingerprint,
      });
    }
  };

  if (loading) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mr-1">React:</span>
      {REACTIONS.map(({ type, emoji, label }) => {
        const active = myReactions.has(type);
        const count = counts[type] || 0;
        return (
          <button
            key={type}
            onClick={() => toggleReaction(type)}
            title={label}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-200 ${
              active
                ? 'border-primary/60 bg-primary/15 text-primary' :'border-border bg-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground'
            }`}
          >
            <span>{emoji}</span>
            <span>{label}</span>
            {count > 0 && (
              <span className={`font-bold ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [comments, setComments] = useState<Comment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!slug) return;
    setCommentsLoading(true);
    const supabase = createClient();
    const { data: commentData } = await supabase
      .from('blog_comments')
      .select('id, author_name, body, created_at, parent_id')
      .eq('post_slug', slug)
      .eq('is_approved', true)
      .order('created_at', { ascending: true });

    const raw = (commentData || []).map((c) => ({
      id: c.id,
      name: c.author_name,
      date: c.created_at,
      text: c.body,
      initials: c.author_name
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      parentId: c.parent_id ?? null,
      replies: [] as Comment[],
    }));

    // Build tree: top-level + nest replies
    const map = new Map<string, Comment>();
    raw.forEach((c) => map.set(c.id, c));
    const roots: Comment[] = [];
    raw.forEach((c) => {
      if (c.parentId && map.has(c.parentId)) {
        map.get(c.parentId)!.replies!.push(c);
      } else {
        roots.push(c);
      }
    });

    setComments(roots);
    setCommentsLoading(false);
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    const supabase = createClient();

    supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error || !data) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        const mapped: Post = {
          id: data.id,
          slug: data.slug,
          title: data.title,
          author: data.author,
          authorRole: data.author_role,
          authorBio: data.author_bio,
          category: data.category,
          tags: data.tags || [],
          status: data.status,
          date: data.date,
          readTime: data.read_time,
          excerpt: data.excerpt,
          content: data.content,
        };
        setPost(mapped);

        supabase
          .from('blog_posts')
          .select('id, slug, title, author, category, tags, status, date, excerpt, read_time, author_role, author_bio')
          .eq('status', 'published')
          .eq('category', data.category)
          .neq('slug', slug)
          .limit(2)
          .then(({ data: relData }) => {
            setRelatedPosts(
              (relData || []).map((r) => ({
                id: r.id,
                slug: r.slug,
                title: r.title,
                author: r.author,
                authorRole: r.author_role,
                authorBio: r.author_bio,
                category: r.category,
                tags: r.tags || [],
                status: r.status,
                date: r.date,
                readTime: r.read_time,
                excerpt: r.excerpt,
                content: '',
              }))
            );
          });

        setLoading(false);
      });
  }, [slug]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const totalComments = comments.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0);

  if (loading) {
    return (
      <main className="bg-background min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh] gap-3 text-muted-foreground font-mono text-sm">
          <span className="w-5 h-5 border border-primary border-t-transparent rounded-full animate-spin" />
          Loading article...
        </div>
        <Footer />
      </main>
    );
  }

  if (notFound || !post) {
    return (
      <main className="bg-background min-h-screen">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <p className="text-muted-foreground font-mono text-sm">Article not found.</p>
          <Link href="/blog" className="text-xs font-mono text-primary underline underline-offset-4">
            ← Back to Blog
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const postUrl = `${baseUrl}/blog/${slug}`;
  const schema = articleSchema(post.title, post.excerpt, postUrl, post.author, post.date);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main className="bg-background overflow-x-hidden min-h-screen">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-12 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,200,255,0.07) 0%, transparent 70%)' }}
          />
          <div className="container max-w-3xl mx-auto relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Link href="/blog" className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider">
                <Icon name="ArrowLeftIcon" size={13} /> Blog
              </Link>
              <span className="text-muted-foreground/40">/</span>
              <span className="text-xs font-mono uppercase tracking-widest text-primary border border-primary/30 px-2 py-0.5 rounded-full">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">{post.author?.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-none">{post.author}</p>
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">{post.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Icon name="CalendarIcon" size={13} />
                  {formatDate(post.date)}
                </span>
                {post.readTime && (
                  <span className="flex items-center gap-1.5">
                    <Icon name="ClockIcon" size={13} />
                    {post.readTime}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Icon name="ChatBubbleLeftRightIcon" size={13} />
                  {totalComments} {totalComments === 1 ? 'comment' : 'comments'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Article content */}
        <section className="px-4 pb-16">
          <div className="container max-w-3xl mx-auto">
            <div className="glass-dark rounded-xl border border-border p-8 md:p-10">
              <p className="text-base text-muted-foreground font-mono leading-relaxed mb-8 pb-8 border-b border-border italic">
                {post.excerpt}
              </p>
              <div className="prose-content">
                {renderContent(post.content)}
              </div>
            </div>
          </div>
        </section>

        {/* Reactions */}
        <section className="px-4 pb-10">
          <div className="container max-w-3xl mx-auto">
            <div className="glass-dark rounded-xl border border-border p-5">
              <ReactionsBar slug={slug} />
            </div>
          </div>
        </section>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <section className="px-4 pb-10">
            <div className="container max-w-3xl mx-auto">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mr-1">Tags:</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="text-xs font-mono text-muted-foreground border border-border px-2.5 py-1 rounded-full hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Author bio */}
        {post.authorBio && (
          <section className="px-4 pb-16">
            <div className="container max-w-3xl mx-auto">
              <div className="glass-dark rounded-xl border border-border p-6 flex gap-5">
                <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">{post.author?.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm mb-0.5">{post.author}</p>
                  <p className="text-xs font-mono text-primary mb-2">{post.authorRole}</p>
                  <p className="text-sm text-muted-foreground font-mono leading-relaxed">{post.authorBio}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <section className="px-4 pb-16">
            <div className="container max-w-3xl mx-auto">
              <h2 className="text-lg font-bold text-foreground mb-5">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="glass-dark rounded-xl border border-border hover:border-primary/40 transition-all duration-300 p-5 group block"
                  >
                    <span className="text-xs font-mono uppercase tracking-widest text-primary border border-primary/30 px-2 py-0.5 rounded-full">
                      {rel.category}
                    </span>
                    <h3 className="font-bold text-foreground text-sm mt-3 mb-2 group-hover:text-primary transition-colors leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      Read article <Icon name="ArrowRightIcon" size={12} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Discussion */}
        <section className="px-4 pb-24">
          <div className="container max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-foreground mb-6">
              Discussion{' '}
              {!commentsLoading && (
                <span className="text-muted-foreground font-mono text-sm font-normal">
                  ({totalComments})
                </span>
              )}
            </h2>

            {commentsLoading ? (
              <div className="space-y-4 mb-10">
                {[1, 2].map((i) => (
                  <div key={i} className="glass-dark rounded-xl border border-border p-5 flex gap-4 animate-pulse">
                    <div className="w-9 h-9 rounded-full bg-muted flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-muted rounded w-32" />
                      <div className="h-3 bg-muted rounded w-full" />
                      <div className="h-3 bg-muted rounded w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : comments.length === 0 ? (
              <div className="mb-10 glass-dark rounded-xl border border-border p-8 text-center">
                <Icon name="ChatBubbleLeftRightIcon" size={28} className="text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-sm font-mono text-muted-foreground">No comments yet. Be the first to share your thoughts.</p>
              </div>
            ) : (
              <div className="space-y-4 mb-10">
                {comments.map((c) => (
                  <CommentItem
                    key={c.id}
                    comment={c}
                    postId={post.id}
                    slug={slug}
                    onRefresh={fetchComments}
                  />
                ))}
              </div>
            )}

            <CommentForm
              postId={post.id}
              slug={slug}
              onSuccess={fetchComments}
            />
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
