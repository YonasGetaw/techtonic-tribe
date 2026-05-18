'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, FileText, Plus, Trash2, Search } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [newBlog, setNewBlog] = useState({ title: '', content: '', author: '', image_url: '', published: false });

  useEffect(() => { fetchBlogs(); }, []);

  async function fetchBlogs() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setBlogs(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('blogs').insert([newBlog]).select().single();
      if (error) throw error;
      if (data) {
        setBlogs([data, ...blogs]);
        setIsCreating(false);
        setNewBlog({ title: '', content: '', author: '', image_url: '', published: false });
      }
    } catch (e) { console.error(e); alert('Failed to create blog post.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this post?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (!error) setBlogs(blogs.filter(b => b.id !== id));
  }

  async function togglePublish(id: string, current: boolean) {
    if (!supabase) return;
    const { error } = await supabase.from('blogs').update({ published: !current }).eq('id', id);
    if (!error) setBlogs(blogs.map(b => b.id === id ? { ...b, published: !current } : b));
  }

  const filtered = blogs.filter(b => {
    const matchSearch = `${b.title} ${b.author || ''}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (statusFilter === 'published' && b.published) || (statusFilter === 'draft' && !b.published);
    return matchSearch && matchStatus;
  });

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56" />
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
                <input required type="text" placeholder="Post Title" value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
                <input type="text" placeholder="Author Name" value={newBlog.author} onChange={e => setNewBlog({...newBlog, author: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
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
            <textarea required placeholder="Write your post content here..." value={newBlog.content} onChange={e => setNewBlog({...newBlog, content: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-y font-mono h-48" />
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Post
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
              <tr>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Post</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Author</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Date</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right text-text-heading dark:text-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                  {search || statusFilter !== 'all' ? 'No posts match your filters.' : 'No blog posts yet.'}
                </td></tr>
              ) : filtered.map(b => (
                <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {b.image_url
                        ? <img src={b.image_url} alt={b.title} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                        : <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0"><FileText className="w-4 h-4 text-orange-500" /></div>}
                      <span className="font-semibold text-text-heading dark:text-white truncate max-w-[200px]">{b.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{b.author || 'Anonymous'}</td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 whitespace-nowrap">{new Date(b.created_at).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5">
                    <button onClick={() => togglePublish(b.id, b.published)} className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${b.published ? 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                      {b.published ? '● Published' : '○ Draft'}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => handleDelete(b.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
