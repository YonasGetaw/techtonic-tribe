'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Calendar, Plus, Trash2, Search, ExternalLink } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState('all');

  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', image_url: '', registration_link: '' });

  useEffect(() => { fetchEvents(); }, []);

  async function fetchEvents() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('events').select('*').order('date', { ascending: false });
      if (error) throw error;
      setEvents(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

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

  const now = new Date();
  const filtered = events.filter(ev => {
    const matchSearch = `${ev.title} ${ev.location || ''}`.toLowerCase().includes(search.toLowerCase());
    const evDate = new Date(ev.date);
    const matchTime = timeFilter === 'all' || (timeFilter === 'upcoming' && evDate >= now) || (timeFilter === 'past' && evDate < now);
    return matchSearch && matchTime;
  });

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search events..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-56" />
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
              <input required type="text" placeholder="Event Title" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input required type="datetime-local" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white" />
              <input type="text" placeholder="Location" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
              <input type="url" placeholder="Registration Link" value={newEvent.registration_link} onChange={e => setNewEvent({...newEvent, registration_link: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea required placeholder="Event Description" value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="min-h-[120px] px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm resize-none" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-text-heading dark:text-white">Cover Image</label>
                <ImageUpload value={newEvent.image_url} onChange={url => setNewEvent({...newEvent, image_url: url})} />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold text-sm">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Event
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
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Event</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Date</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Location</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Status</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Registration</th>
                <th className="px-5 py-3.5 font-semibold text-right text-text-heading dark:text-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-gray-400">
                  {search || timeFilter !== 'all' ? 'No events match your filters.' : 'No events yet.'}
                </td></tr>
              ) : filtered.map(ev => {
                const isPast = new Date(ev.date) < now;
                return (
                  <tr key={ev.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {ev.image_url
                          ? <img src={ev.image_url} alt={ev.title} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                          : <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0"><Calendar className="w-4 h-4 text-amber-500" /></div>}
                        <span className="font-semibold text-text-heading dark:text-white truncate max-w-[180px]">{ev.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 whitespace-nowrap">{new Date(ev.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{ev.location || '—'}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${isPast ? 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>
                        {isPast ? 'Past' : 'Upcoming'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      {ev.registration_link
                        ? <a href={ev.registration_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary text-xs font-semibold hover:underline"><ExternalLink className="w-3 h-3" /> Register</a>
                        : <span className="text-gray-400 text-xs">—</span>}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button onClick={() => handleDelete(ev.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
