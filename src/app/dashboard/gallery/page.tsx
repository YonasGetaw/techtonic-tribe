'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Image as ImageIcon, Plus, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageUpload } from '@/components/ImageUpload';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['Hackathon Moments', 'Bootcamp Sessions', 'Workshop Highlights', 'Community & Fun'];
const ADMIN_CATEGORIES = ['All', ...CATEGORIES];

export default function DashboardGalleryPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightbox, setLightbox] = useState<string | null>(null);

  // Instructor specific states
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [newImage, setNewImage] = useState({ title: '', image_url: '', category: '' });

  useEffect(() => {
    async function load() {
      if (!supabase) return;

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);

      const { data } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
      setImages(data || []);
      setLoading(false);
    }
    load();
  }, [router]);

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

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  const isInstructor = profile?.role === 'instructor';

  if (isInstructor) {
    const filtered = images.filter(img => {
      const matchSearch = (img.title || '').toLowerCase().includes(search.toLowerCase());
      const matchCat = catFilter === 'All' || img.category === catFilter;
      return matchSearch && matchCat;
    });

    return (
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-[#0A1A17] p-3 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gallery..."
                className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary w-full sm:w-48 text-text-heading dark:text-white" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ADMIN_CATEGORIES.map(cat => (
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
                  <input type="text" placeholder="Title / Caption (Optional)" value={newImage.title} onChange={e => setNewImage({...newImage, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                  <select value={newImage.category} onChange={e => setNewImage({...newImage, category: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white">
                    <option value="" disabled className="text-black">Select a category...</option>
                    {CATEGORIES.map(c => <option key={c} value={c} className="text-black">{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl">Cancel</button>
                <button type="submit" disabled={saving || !newImage.image_url} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm disabled:opacity-50">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Image
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(img => (
            <div key={img.id} className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#0A1A17] border border-gray-200 dark:border-white/10 shadow-sm flex flex-col">
              <div className="aspect-square bg-gray-100 dark:bg-white/5 relative">
                <img src={img.image_url} alt={img.title || 'Gallery'} className="w-full h-full object-cover" />
                <button onClick={() => handleDelete(img.id)} className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 dark:bg-black/80 text-red-500 hover:text-white hover:bg-red-500 transition-colors opacity-0 group-hover:opacity-100 shadow-sm">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-white dark:bg-[#0A1A17] flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-text-heading dark:text-white text-sm line-clamp-1">{img.title || 'Untitled'}</h4>
                  <p className="text-[10px] text-gray-500 font-medium uppercase mt-1">{img.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // STUDENT VIEW (Original Logic)
  const displayed = activeCategory === 'all' ? images : images.filter(img => img.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setActiveCategory('all')} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${activeCategory === 'all' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}>All</button>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${activeCategory === cat ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}>{cat}</button>
        ))}
      </div>

      {displayed.length === 0 ? (
        <div className="text-center text-gray-400 py-16"><ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No images in this category.</p></div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {displayed.map((img, i) => (
            <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
              onClick={() => setLightbox(img.image_url)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-white/5 cursor-pointer border border-gray-200 dark:border-white/10 hover:border-primary transition-all">
              <img src={img.image_url} alt={img.title || 'Gallery'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {img.title && (
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-medium truncate">{img.title}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Preview" className="max-w-full max-h-[90vh] rounded-2xl object-contain" />
        </div>
      )}
    </div>
  );
}
