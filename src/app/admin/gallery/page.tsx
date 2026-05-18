'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Image as ImageIcon, Plus, Trash2, Search } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

const CATEGORIES = ['All', 'Hackathon Moments', 'Bootcamp Sessions', 'Workshop Highlights', 'Community & Fun'];

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [newImage, setNewImage] = useState({ title: '', image_url: '', category: '' });

  useEffect(() => { fetchImages(); }, []);

  async function fetchImages() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setImages(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('gallery').insert([newImage]).select().single();
      if (error) throw error;
      if (data) { setImages([data, ...images]); setIsCreating(false); setNewImage({ title: '', image_url: '', category: '' }); }
    } catch (e) { console.error(e); alert('Failed to add image.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this image?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (!error) setImages(images.filter(img => img.id !== id));
  }

  const filtered = images.filter(img => {
    const matchSearch = (img.title || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === 'All' || img.category === catFilter;
    return matchSearch && matchCat;
  });

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-[#0A1A17] p-3 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gallery..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary w-full sm:w-48" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${catFilter === cat ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'}`}>
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs text-gray-400">{filtered.length} image{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm shrink-0 w-full sm:w-auto justify-center">
          <Plus className="w-4 h-4" /> Add Image
        </button>
      </div>

      {isCreating && (
        <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
          <h3 className="text-base font-bold text-text-heading dark:text-white mb-4">Upload Image</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-text-heading dark:text-white">Upload Image</label>
                <ImageUpload value={newImage.image_url} onChange={url => setNewImage({...newImage, image_url: url})} />
              </div>
              <div className="space-y-4">
                <input type="text" placeholder="Title / Caption (Optional)" value={newImage.title} onChange={e => setNewImage({...newImage, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
                <select value={newImage.category} onChange={e => setNewImage({...newImage, category: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white">
                  <option value="" disabled>Select a category...</option>
                  {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c} className="text-black">{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving || !newImage.image_url} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm disabled:opacity-50">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Image
              </button>
            </div>
          </form>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <ImageIcon className="w-12 h-12 mb-3 opacity-20" />
          <p>{search || catFilter !== 'All' ? 'No images match your filters.' : 'No images yet.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(img => (
            <div key={img.id} className="group relative rounded-2xl overflow-hidden aspect-square border border-gray-200 dark:border-white/10 shadow-sm bg-gray-100 dark:bg-white/5">
              <img src={img.image_url} alt={img.title || 'Gallery'} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                <div className="flex justify-end">
                  <button onClick={() => handleDelete(img.id)} className="text-white hover:text-red-400 bg-black/50 p-1.5 rounded-lg backdrop-blur-sm transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  {img.title && <p className="text-white font-bold text-xs truncate">{img.title}</p>}
                  {img.category && <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-0.5 rounded-md">{img.category}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
