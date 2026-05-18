'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Mail, Trash2, CheckCircle } from 'lucide-react';

export default function MessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this message?')) return;
    if (!supabase) return;
    
    try {
      const { error } = await supabase.from('messages').delete().eq('id', id);
      if (error) throw error;
      setMessages(messages.filter(m => m.id !== id));
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  }

  async function markAsRead(id: string, currentStatus: string) {
    if (!supabase) return;
    const newStatus = currentStatus === 'unread' ? 'read' : 'unread';
    try {
      const { error } = await supabase.from('messages').update({ status: newStatus }).eq('id', id);
      if (error) throw error;
      setMessages(messages.map(m => m.id === id ? { ...m, status: newStatus } : m));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  }

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">


      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-12 text-center text-gray-500 flex flex-col items-center">
            <Mail className="w-12 h-12 mb-4 opacity-20" />
            <p>Your inbox is empty!</p>
          </div>
        ) : (
          messages.map(m => (
            <div key={m.id} className={`bg-white dark:bg-[#0A1A17] rounded-2xl border ${m.status === 'unread' ? 'border-primary/50 shadow-md' : 'border-gray-200 dark:border-white/10 shadow-sm'} p-6 transition-all`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-text-heading dark:text-white text-lg">{m.subject || 'No Subject'}</h3>
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-300">
                    From: {m.name} <span className="text-primary font-normal">&lt;{m.email}&gt;</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{new Date(m.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => markAsRead(m.id, m.status)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${m.status === 'unread' ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10'}`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {m.status === 'unread' ? 'Mark Read' : 'Mark Unread'}
                  </button>
                  <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-sm text-text-body dark:text-gray-300 whitespace-pre-wrap">
                {m.message}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
