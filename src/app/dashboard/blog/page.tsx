'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, FileText, Clock, User, Plus, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageUpload } from '@/components/ImageUpload';
import { useRouter } from 'next/navigation';

export default function DashboardBlogPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  // Instructor specific states
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newBlog, setNewBlog] = useState({ title: '', content: '', author: '', image_url: '', published: false });

  useEffect(() => {
    async function load() {
      if (!supabase) return;

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);

      const { data } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      setPosts(data || []);
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('blogs').insert([newBlog]).select().single();
      if (error) throw error;
      if (data) {
        setPosts([data, ...posts]);
        setIsCreating(false);
        setNewBlog({ title: '', content: '', author: '', image_url: '', published: false });
      }
    } catch (e) { console.error(e); alert('Failed to create blog post.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this post?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (!error) setPosts(posts.filter(b => b.id !== id));
  }

  async function togglePublish(id: string, current: boolean) {
    if (!supabase) return;
    const { error } = await supabase.from('blogs').update({ published: !current }).eq('id', id);
    if (!error) setPosts(posts.map(b => b.id === id ? { ...b, published: !current } : b));
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  const isInstructor = profile?.role === 'instructor';

  if (isInstructor) {
    const filtered = posts.filter(b => {
      const matchSearch = `${b.title} ${b.author || ''}`.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || (statusFilter === 'published' && b.published) || (statusFilter === 'draft' && !b.published);
      return matchSearch && matchStatus;
    });

    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-1 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts..."
                className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56 text-text-heading dark:text-white" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary text-text-heading dark:text-white">
              <option value="all">All Posts</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <span className="text-xs text-gray-400 self-center">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm shrink-0">
            <Plus className="w-4 h-4" /> New Post
          </button>
        </div>

        {isCreating && (
          <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
            <h3 className="text-base font-bold text-text-heading dark:text-white mb-4">New Blog Post</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-4">
                  <input required type="text" placeholder="Post Title" value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                  <input type="text" placeholder="Author Name" value={newBlog.author} onChange={e => setNewBlog({...newBlog, author: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                  <label className="flex items-center gap-2 px-1 cursor-pointer">
                    <input type="checkbox" checked={newBlog.published} onChange={e => setNewBlog({...newBlog, published: e.target.checked})} className="rounded h-4 w-4 accent-primary" />
                    <span className="text-sm font-semibold text-text-heading dark:text-white">Publish immediately</span>
                  </label>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-text-heading dark:text-white">Cover Image</label>
                  <ImageUpload value={newBlog.image_url} onChange={url => setNewBlog({...newBlog, image_url: url})} />
                </div>
              </div>
              <textarea required placeholder="Write your post content here..." value={newBlog.content} onChange={e => setNewBlog({...newBlog, content: e.target.value})} className="w-full min-h-[250px] px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-y text-text-heading dark:text-white" />
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl">Cancel</button>
                <button type="submit" disabled={saving} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm disabled:opacity-50 hover:bg-accent-hover">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Post
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(post => (
            <div key={post.id} className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              {post.image_url && (
                <div className="h-40 overflow-hidden relative">
                  <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm ${post.published ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'}`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-black text-text-heading dark:text-white line-clamp-1">{post.title}</h3>
                </div>
                <p className="text-xs text-gray-500 line-clamp-3 mb-4 flex-1">{post.content?.substring(0, 150)}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                  <span className="text-xs text-gray-400 font-medium">{new Date(post.created_at).toLocaleDateString()}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => togglePublish(post.id, post.published)} className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-colors ${post.published ? 'text-amber-600 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100' : 'text-green-600 bg-green-50 dark:bg-green-500/10 hover:bg-green-100'}`}>
                      {post.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={() => handleDelete(post.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // STUDENT VIEW (Original Logic)
  const publishedPosts = posts.filter(p => p.published);

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary font-medium transition-colors">← Back to Blog</button>
        {selected.image_url && <img src={selected.image_url} alt={selected.title} className="w-full h-64 object-cover rounded-2xl border border-gray-200 dark:border-white/10" />}
        <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
          <h1 className="text-2xl font-black text-text-heading dark:text-white mb-2">{selected.title}</h1>
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
            {selected.author && <span className="flex items-center gap-1"><User className="w-3 h-3" />{selected.author}</span>}
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(selected.created_at).toLocaleDateString()}</span>
          </div>
          <div className="prose dark:prose-invert prose-sm max-w-none text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{selected.content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {publishedPosts.length === 0 ? (
        <div className="text-center text-gray-400 py-16"><FileText className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No posts published yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {publishedPosts.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              onClick={() => setSelected(post)}
              className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group">
              {post.image_url && (
                <div className="h-44 overflow-hidden">
                  <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-5">
                <h3 className="font-black text-text-heading dark:text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-4">{post.content?.substring(0, 150)}...</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  {post.author && <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>}
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(post.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
