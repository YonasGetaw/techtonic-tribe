'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Briefcase, Plus, Trash2, Search, ExternalLink, GitBranch } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const [newProject, setNewProject] = useState({ title: '', description: '', author: '', demo_link: '', github_link: '', image_url: '' });

  useEffect(() => { fetchProjects(); }, []);

  async function fetchProjects() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setProjects(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('projects').insert([newProject]).select().single();
      if (error) throw error;
      if (data) {
        setProjects([data, ...projects]);
        setIsCreating(false);
        setNewProject({ title: '', description: '', author: '', demo_link: '', github_link: '', image_url: '' });
      }
    } catch (e) { console.error(e); alert('Failed to create project.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this project?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) setProjects(projects.filter(p => p.id !== id));
  }

  const filtered = projects.filter(p =>
    `${p.title} ${p.author || ''}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56" />
          </div>
          <span className="text-xs text-gray-400 self-center">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm shrink-0">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {isCreating && (
        <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
          <h3 className="text-base font-bold text-text-heading dark:text-white mb-4">New Project</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Project Title" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="text" placeholder="Author / Creator" value={newProject.author} onChange={e => setNewProject({...newProject, author: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="url" placeholder="Demo Link URL" value={newProject.demo_link} onChange={e => setNewProject({...newProject, demo_link: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="url" placeholder="GitHub Link URL" value={newProject.github_link} onChange={e => setNewProject({...newProject, github_link: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea required placeholder="Project Description" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} className="min-h-[120px] px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-none" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-text-heading dark:text-white">Cover Image</label>
                <ImageUpload value={newProject.image_url} onChange={url => setNewProject({...newProject, image_url: url})} />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Project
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
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Project</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Author</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Description</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Links</th>
                <th className="px-5 py-3.5 font-semibold text-right text-text-heading dark:text-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                  {search ? 'No projects match your search.' : 'No projects yet.'}
                </td></tr>
              ) : filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {p.image_url
                        ? <img src={p.image_url} alt={p.title} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                        : <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0"><Briefcase className="w-4 h-4 text-emerald-500" /></div>}
                      <span className="font-semibold text-text-heading dark:text-white truncate max-w-[160px]">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{p.author || '—'}</td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 max-w-[220px]">
                    <p className="line-clamp-2 text-xs">{p.description}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      {p.demo_link && <a href={p.demo_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary text-xs font-semibold hover:underline"><ExternalLink className="w-3 h-3" /> Demo</a>}
                      {p.github_link && <a href={p.github_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-gray-500 text-xs font-semibold hover:underline"><GitBranch className="w-3 h-3" /> GitHub</a>}
                      {!p.demo_link && !p.github_link && <span className="text-gray-400 text-xs">—</span>}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors">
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
