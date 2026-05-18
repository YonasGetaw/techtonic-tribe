'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, BookOpen, Plus, Trash2, Search, ExternalLink } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [newCourse, setNewCourse] = useState({
    title: '', description: '', instructor: '', duration: '', status: 'active', image_url: '', course_url: ''
  });

  useEffect(() => { fetchCourses(); }, []);

  async function fetchCourses() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('courses').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setCourses(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('courses').insert([newCourse]).select().single();
      if (error) throw error;
      if (data) {
        setCourses([data, ...courses]);
        setIsCreating(false);
        setNewCourse({ title: '', description: '', instructor: '', duration: '', status: 'active', image_url: '', course_url: '' });
      }
    } catch (e) { console.error(e); alert('Failed to create course.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this course?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('courses').delete().eq('id', id);
    if (!error) setCourses(courses.filter(c => c.id !== id));
  }

  const filtered = courses.filter(c => {
    const matchSearch = `${c.title} ${c.instructor}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary text-text-heading dark:text-white">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="upcoming">Upcoming</option>
            <option value="archived">Archived</option>
          </select>
          <span className="text-xs text-gray-400 self-center">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm shrink-0">
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>

      {isCreating && (
        <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Course Title" value={newCourse.title} onChange={e => setNewCourse({...newCourse, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="text" placeholder="Instructor Name" value={newCourse.instructor} onChange={e => setNewCourse({...newCourse, instructor: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="text" placeholder="Duration (e.g. 6 Weeks)" value={newCourse.duration} onChange={e => setNewCourse({...newCourse, duration: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="url" placeholder="Course URL (optional)" value={newCourse.course_url} onChange={e => setNewCourse({...newCourse, course_url: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <select value={newCourse.status} onChange={e => setNewCourse({...newCourse, status: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white">
                <option value="active" className="text-black">Active</option>
                <option value="upcoming" className="text-black">Upcoming</option>
                <option value="archived" className="text-black">Archived</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea required placeholder="Course Description" value={newCourse.description} onChange={e => setNewCourse({...newCourse, description: e.target.value})} className="w-full min-h-[128px] px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-none" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-text-heading dark:text-white">Course Cover Image</label>
                <ImageUpload value={newCourse.image_url} onChange={url => setNewCourse({...newCourse, image_url: url})} />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Course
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
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Course</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Instructor</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Duration</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Status</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">URL</th>
                <th className="px-5 py-3.5 font-semibold text-right text-text-heading dark:text-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-gray-400">
                  {search || statusFilter !== 'all' ? 'No courses match your filters.' : 'No courses yet. Add one above.'}
                </td></tr>
              ) : filtered.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {c.image_url
                        ? <img src={c.image_url} alt={c.title} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                        : <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0"><BookOpen className="w-4 h-4 text-blue-500" /></div>}
                      <span className="font-semibold text-text-heading dark:text-white truncate max-w-[160px]">{c.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{c.instructor || '—'}</td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{c.duration || '—'}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      c.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      c.status === 'upcoming' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>{c.status}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    {c.course_url
                      ? <a href={c.course_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary text-xs font-semibold hover:underline"><ExternalLink className="w-3 h-3" /> Link</a>
                      : <span className="text-gray-400 text-xs">—</span>}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors">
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
