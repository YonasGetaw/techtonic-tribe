'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, BookOpen, Clock, User as UserIcon, Plus, Trash2, Search, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageUpload } from '@/components/ImageUpload';
import { useRouter } from 'next/navigation';

export default function DashboardCoursesPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Instructor specific states
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [newCourse, setNewCourse] = useState({
    title: '', description: '', instructor: '', duration: '', status: 'active', image_url: '', course_url: ''
  });

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);

      const { data } = await supabase.from('courses').select('*').order('created_at', { ascending: false });
      setCourses(data || []);
      setLoading(false);
    }
    load();
  }, [router]);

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

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  const isInstructor = profile?.role === 'instructor';

  if (isInstructor) {
    // Return INSTRUCTOR (ADMIN) VIEW
    const filtered = courses.filter(c => {
      const matchSearch = `${c.title} ${c.instructor}`.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filter === 'all' || c.status === filter;
      return matchSearch && matchStatus;
    });

    return (
      <div className="space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-1 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
                className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56 text-text-heading dark:text-white" />
            </div>
            <select value={filter} onChange={e => setFilter(e.target.value)}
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
                <input required type="text" placeholder="Course Title" value={newCourse.title} onChange={e => setNewCourse({...newCourse, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input type="text" placeholder="Instructor Name" value={newCourse.instructor} onChange={e => setNewCourse({...newCourse, instructor: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input type="text" placeholder="Duration (e.g. 6 Weeks)" value={newCourse.duration} onChange={e => setNewCourse({...newCourse, duration: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input type="url" placeholder="Course URL (optional)" value={newCourse.course_url} onChange={e => setNewCourse({...newCourse, course_url: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <select value={newCourse.status} onChange={e => setNewCourse({...newCourse, status: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white">
                  <option value="active" className="text-black">Active</option>
                  <option value="upcoming" className="text-black">Upcoming</option>
                  <option value="archived" className="text-black">Archived</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea required placeholder="Course Description" value={newCourse.description} onChange={e => setNewCourse({...newCourse, description: e.target.value})} className="w-full min-h-[128px] px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-none text-text-heading dark:text-white" />
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-2">Course Image</p>
                  <ImageUpload value={newCourse.image_url} onChange={(url) => setNewCourse({...newCourse, image_url: url})} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-primary text-white hover:bg-accent-hover disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Course'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(course => (
            <div key={course.id} className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-40 bg-gray-100 dark:bg-white/5 relative">
                {course.image_url ? (
                  <img src={course.image_url} alt={course.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><BookOpen className="w-8 h-8 text-gray-300 dark:text-gray-600" /></div>
                )}
                <div className="absolute top-2 right-2 flex gap-1">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm ${course.status === 'active' ? 'bg-green-500 text-white' : course.status === 'upcoming' ? 'bg-amber-500 text-white' : 'bg-gray-500 text-white'}`}>
                    {course.status}
                  </span>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-black text-text-heading dark:text-white line-clamp-1">{course.title}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 flex-1">{course.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-400 mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                  <span className="flex items-center gap-1"><UserIcon className="w-3 h-3" /> {course.instructor || 'Unassigned'}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration || 'N/A'}</span>
                </div>

                <div className="flex items-center justify-between mt-4">
                  {course.course_url ? (
                    <a href={course.course_url} target="_blank" rel="noreferrer" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                      View Link <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : <span />}
                  <button onClick={() => handleDelete(course.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors" title="Delete Course">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // STUDENT VIEW (Original Logic)
  const filtered = filter === 'all' ? courses : courses.filter(c => c.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-4">
        <div className="flex gap-2">
          {['all', 'active', 'upcoming', 'archived'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${filter === f ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center text-gray-400 py-16"><BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No courses found.</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((course, i) => (
            <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="h-40 bg-gradient-to-br from-blue-500 to-cyan-500 relative overflow-hidden">
                {course.image_url ? (
                  <img src={course.image_url} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><BookOpen className="w-12 h-12 text-white/40" /></div>
                )}
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${course.status === 'active' ? 'bg-green-500 text-white' : course.status === 'upcoming' ? 'bg-amber-500 text-white' : 'bg-gray-500 text-white'}`}>
                    {course.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-black text-text-heading dark:text-white mb-1 line-clamp-1 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{course.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {course.instructor && <span className="flex items-center gap-1"><UserIcon className="w-3 h-3" />{course.instructor}</span>}
                  {course.duration && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
