'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Save, Loader2, CheckCircle2, Plus, Trash2, GripVertical } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [settings, setSettings] = useState({
    id: '',
    hero_title: 'LEARN, BUILD, GROW',
    hero_subtitle: 'Your Future Starts Here',
    hero_description: 'Join the Ultimate Tech Ecosystem',
    about_title: 'About Techtonic Tribe',
    about_description: 'We are a community of developers, designers, and tech enthusiasts.',
    features_title: 'What We Offer',
  });

  const [navLinks, setNavLinks] = useState<NavLink[]>([]);

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .limit(1)
        .single();
        
      if (error && error.code !== 'PGRST116') throw error;
      
      if (data) {
        setSettings({
          id: data.id,
          hero_title: data.hero_title || '',
          hero_subtitle: data.hero_subtitle || '',
          hero_description: data.hero_description || '',
          about_title: data.about_title || '',
          about_description: data.about_description || '',
          features_title: data.features_title || ''
        });
        setNavLinks(data.nav_links || [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/#about' },
          { label: 'Events', href: '/events' },
          { label: 'Blog', href: '/blog' }
        ]);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return alert('Supabase client not initialized.');
    
    setSaving(true);
    setSuccess(false);

    try {
      const payload = {
        hero_title: settings.hero_title,
        hero_subtitle: settings.hero_subtitle,
        hero_description: settings.hero_description,
        about_title: settings.about_title,
        about_description: settings.about_description,
        features_title: settings.features_title,
        nav_links: navLinks,
        updated_at: new Date()
      };

      if (settings.id) {
        const { error } = await supabase.from('site_settings').update(payload).eq('id', settings.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase.from('site_settings').insert([payload]).select().single();
        if (error) throw error;
        if (data) setSettings({...settings, id: data.id});
      }
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error: any) {
      console.error('Error saving settings:', error.message || error);
      alert(`Error saving settings: ${error.message || 'Unknown error'}. Ensure you ran the SQL query to add columns.`);
    } finally {
      setSaving(false);
    }
  }

  function addNavLink() {
    setNavLinks([...navLinks, { label: 'New Link', href: '/' }]);
  }

  function removeNavLink(index: number) {
    setNavLinks(navLinks.filter((_, i) => i !== index));
  }

  function updateNavLink(index: number, field: keyof NavLink, value: string) {
    const newLinks = [...navLinks];
    newLinks[index][field] = value;
    setNavLinks(newLinks);
  }

  function moveNavLink(index: number, direction: 'up' | 'down') {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === navLinks.length - 1) return;
    
    const newLinks = [...navLinks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newLinks[index], newLinks[targetIndex]] = [newLinks[targetIndex], newLinks[index]];
    setNavLinks(newLinks);
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="max-w-4xl space-y-8">
      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-text-heading dark:text-white">Landing Page & Navigation</h2>
          {success && (
            <span className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-bold bg-green-50 dark:bg-green-900/30 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4" /> Saved!
            </span>
          )}
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-10">
          
          {/* Navbar Editor */}
          <section>
            <h3 className="text-lg font-black text-text-heading dark:text-white mb-4 border-b border-gray-100 dark:border-white/10 pb-2">Navigation Menu</h3>
            <p className="text-sm text-gray-500 mb-4">Manage the links shown in the top navigation bar of the public site.</p>
            
            <div className="space-y-3">
              {navLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-3 bg-gray-50 dark:bg-white/5 p-3 rounded-xl border border-gray-200 dark:border-white/10">
                  <div className="flex flex-col gap-1 text-gray-400">
                    <button type="button" onClick={() => moveNavLink(index, 'up')} disabled={index === 0} className="hover:text-primary disabled:opacity-30"><GripVertical className="w-4 h-4" /></button>
                  </div>
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) => updateNavLink(index, 'label', e.target.value)}
                    placeholder="Link Label"
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary"
                    required
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) => updateNavLink(index, 'href', e.target.value)}
                    placeholder="URL (/about, https://...)"
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary font-mono"
                    required
                  />
                  <button type="button" onClick={() => removeNavLink(index)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addNavLink} className="flex items-center gap-2 text-sm font-bold text-primary hover:text-accent-hover mt-2">
                <Plus className="w-4 h-4" /> Add Link
              </button>
            </div>
          </section>

          {/* Hero Editor */}
          <section>
            <h3 className="text-lg font-black text-text-heading dark:text-white mb-4 border-b border-gray-100 dark:border-white/10 pb-2">Hero Section</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">Hero Title (Main Tagline)</label>
                <input type="text" value={settings.hero_title} onChange={(e) => setSettings({...settings, hero_title: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">Hero Subtitle</label>
                <input type="text" value={settings.hero_subtitle} onChange={(e) => setSettings({...settings, hero_subtitle: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">Hero Description</label>
                <textarea value={settings.hero_description} onChange={(e) => setSettings({...settings, hero_description: e.target.value})} rows={3} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium resize-none" required />
              </div>
            </div>
          </section>

          {/* About Editor */}
          <section>
            <h3 className="text-lg font-black text-text-heading dark:text-white mb-4 border-b border-gray-100 dark:border-white/10 pb-2">About Section</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">About Title</label>
                <input type="text" value={settings.about_title} onChange={(e) => setSettings({...settings, about_title: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">About Description</label>
                <textarea value={settings.about_description} onChange={(e) => setSettings({...settings, about_description: e.target.value})} rows={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium resize-none" />
              </div>
            </div>
          </section>

          {/* Features Editor */}
          <section>
            <h3 className="text-lg font-black text-text-heading dark:text-white mb-4 border-b border-gray-100 dark:border-white/10 pb-2">Features Section</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-1">Features Title</label>
                <input type="text" value={settings.features_title} onChange={(e) => setSettings({...settings, features_title: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-primary transition-colors font-medium" />
              </div>
            </div>
          </section>

          <div className="pt-4 flex justify-end sticky bottom-0 bg-white/80 dark:bg-[#0A1A17]/80 backdrop-blur-md py-4 border-t border-gray-100 dark:border-white/10">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-primary hover:bg-accent-hover text-white px-6 py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {saving ? 'Saving...' : 'Save All Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
