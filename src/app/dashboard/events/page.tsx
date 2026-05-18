'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Calendar, MapPin, ExternalLink, Plus, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageUpload } from '@/components/ImageUpload';
import { useRouter } from 'next/navigation';

export default function DashboardEventsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  // Instructor Specific States
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState('all');
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', image_url: '', registration_link: '' });

  useEffect(() => {
    async function load() {
      if (!supabase) return;

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);

      const { data } = await supabase.from('events').select('*').order('date', { ascending: true });
      setEvents(data || []);
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('events').insert([newEvent]).select().single();
      if (error) throw error;
      if (data) {
        setEvents([data, ...events]);
        setIsCreating(false);
        setNewEvent({ title: '', description: '', date: '', location: '', image_url: '', registration_link: '' });
      }
    } catch (e) { console.error(e); alert('Failed to create event.'); } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this event?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('events').delete().eq('id', id);
    if (!error) setEvents(events.filter(e => e.id !== id));
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  const isInstructor = profile?.role === 'instructor';
  const now = new Date();

  if (isInstructor) {
    const filtered = events.filter(ev => {
      const matchSearch = `${ev.title} ${ev.location || ''}`.toLowerCase().includes(search.toLowerCase());
      const evDate = new Date(ev.date);
      const matchTime = timeFilter === 'all' || (timeFilter === 'upcoming' && evDate >= now) || (timeFilter === 'past' && evDate < now);
      return matchSearch && matchTime;
    });

    return (
      <div className="space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-1 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search events..."
                className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56 text-text-heading dark:text-white" />
            </div>
            <select value={timeFilter} onChange={e => setTimeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary text-text-heading dark:text-white">
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past</option>
            </select>
            <span className="text-xs text-gray-400 self-center">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary hover:bg-accent-hover text-white px-4 py-2 rounded-xl font-bold text-sm shrink-0">
            <Plus className="w-4 h-4" /> Add Event
          </button>
        </div>

        {isCreating && (
          <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
            <h3 className="text-base font-bold text-text-heading dark:text-white mb-4">New Event</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required type="text" placeholder="Event Title" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input required type="datetime-local" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input type="text" placeholder="Location" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
                <input type="url" placeholder="Registration Link" value={newEvent.registration_link} onChange={e => setNewEvent({...newEvent, registration_link: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea required placeholder="Event Description" value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="min-h-[120px] px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-none text-text-heading dark:text-white" />
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-text-heading dark:text-white">Cover Image</label>
                  <ImageUpload value={newEvent.image_url} onChange={url => setNewEvent({...newEvent, image_url: url})} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-primary text-white hover:bg-accent-hover disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Event'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(event => (
            <div key={event.id} className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-40 bg-gray-100 dark:bg-white/5 relative">
                {event.image_url ? (
                  <img src={event.image_url} alt={event.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Calendar className="w-8 h-8 text-gray-300 dark:text-gray-600" /></div>
                )}
                {event.date && (
                  <div className="absolute top-2 left-2 bg-white/90 dark:bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 text-center shadow-sm">
                    <div className="text-xs font-black text-primary leading-none">{new Date(event.date).getDate()}</div>
                    <div className="text-[9px] font-bold uppercase text-gray-500 dark:text-gray-400">{new Date(event.date).toLocaleString('en', { month: 'short' })}</div>
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-black text-text-heading dark:text-white line-clamp-1">{event.title}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 flex-1">{event.description}</p>
                
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                  {event.location && <span className="flex items-center gap-2 text-xs text-gray-500"><MapPin className="w-3 h-3 text-gray-400" />{event.location}</span>}
                  
                  <div className="flex items-center justify-between mt-2">
                    {event.registration_link ? (
                      <a href={event.registration_link} target="_blank" rel="noreferrer" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                        Registration <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : <span />}
                    <button onClick={() => handleDelete(event.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors" title="Delete Event">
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
  const nowIso = new Date().toISOString();
  const displayed = tab === 'upcoming'
    ? events.filter(e => !e.date || e.date >= nowIso)
    : events.filter(e => e.date && e.date < nowIso);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-4">
        <div className="flex gap-2">
          {(['upcoming', 'past'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${tab === t ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {displayed.length === 0 ? (
        <div className="text-center text-gray-400 py-16"><Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No {tab} events.</p></div>
      ) : (
        <div className="space-y-4">
          {displayed.map((event, i) => (
            <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-5 shadow-sm hover:shadow-md transition-all flex gap-4 group">
              
              {/* Date block */}
              {event.date ? (
                <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex flex-col items-center justify-center shrink-0">
                  <span className="text-amber-600 dark:text-amber-400 font-black text-xl leading-none">{new Date(event.date).getDate()}</span>
                  <span className="text-amber-500 text-[10px] font-bold uppercase">{new Date(event.date).toLocaleString('en', { month: 'short' })}</span>
                </div>
              ) : (
                <div className="w-14 h-14 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6 text-gray-400" />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 overflow-hidden">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black text-text-heading dark:text-white group-hover:text-primary transition-colors truncate">{event.title}</h3>
                </div>
                {event.date && (
                  <p className="text-xs text-gray-500 mt-0.5">{new Date(event.date).toLocaleDateString('en', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                )}
                {event.description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{event.description}</p>}
                <div className="flex items-center gap-4 mt-3">
                  {event.location && (
                    <span className="flex items-center gap-1 text-xs text-gray-500"><MapPin className="w-3 h-3" />{event.location}</span>
                  )}
                  {event.registration_link && (
                    <a href={event.registration_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-primary font-bold hover:underline">
                      <ExternalLink className="w-3 h-3" /> Register
                    </a>
                  )}
                </div>
              </div>

              {/* Image */}
              {event.image_url && (
                <img src={event.image_url} alt={event.title} className="w-20 h-20 rounded-xl object-cover shrink-0 hidden sm:block" />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
