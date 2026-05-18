'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, User, Search, X, ZoomIn, BadgeCheck, UserPlus, Filter, Eye, EyeOff } from 'lucide-react';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');

  // ID Preview
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState('');

  // Create Instructor modal
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [newInstructor, setNewInstructor] = useState({ email: '', password: '', first_name: '', last_name: '', department: '' });
  const [createMsg, setCreateMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setUsers(data || []);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }

  async function toggleStatus(userId: string, currentStatus: string) {
    try {
      if (!supabase) return;
      const newStatus = (!currentStatus || currentStatus === 'active') ? 'inactive' : 'active';
      const { error } = await supabase.from('profiles').update({ status: newStatus }).eq('id', userId);
      if (error) { alert(`Could not update status: ${error.message}`); return; }
      setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    } catch (e) { console.error(e); }
  }

  async function handleCreateInstructor(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setCreateMsg(null);
    try {
      const res = await fetch('/api/admin/create-instructor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInstructor),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Failed to create instructor');
      setCreateMsg({ type: 'success', text: `Instructor ${newInstructor.first_name} ${newInstructor.last_name} created successfully!` });
      setNewInstructor({ email: '', password: '', first_name: '', last_name: '', department: '' });
      fetchUsers(); // Refresh list
    } catch (err: any) {
      setCreateMsg({ type: 'error', text: err.message });
    } finally {
      setCreating(false);
    }
  }

  const departments = ['all', ...Array.from(new Set(users.map(u => u.department).filter(Boolean)))];

  const filtered = users.filter(u => {
    const matchSearch = `${u.first_name} ${u.last_name} ${u.email} ${u.student_id || ''}`.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    const matchDept = deptFilter === 'all' || u.department === deptFilter;
    return matchSearch && matchRole && matchDept;
  });

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-5">

      {/* ID Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setPreviewUrl(null)}>
          <div className="relative bg-white dark:bg-[#0A1A17] rounded-2xl shadow-2xl max-w-lg w-full p-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-primary" />
                <p className="font-bold text-sm">{previewName} — Student ID</p>
              </div>
              <button onClick={() => setPreviewUrl(null)} className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-white/10 hover:bg-gray-200 transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <img src={previewUrl} alt="Student ID" className="w-full rounded-xl object-contain max-h-80 border border-gray-200 dark:border-white/10" />
            <a href={previewUrl} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 text-xs text-primary font-semibold hover:underline">Open full size ↗</a>
          </div>
        </div>
      )}

      {/* Create Instructor Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white dark:bg-[#0A1A17] rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-black text-text-heading dark:text-white text-lg">Create Instructor</h3>
                <p className="text-xs text-gray-500 mt-0.5">Instructors can post courses, blogs & gallery items.</p>
              </div>
              <button onClick={() => { setShowCreate(false); setCreateMsg(null); }} className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {createMsg && (
              <div className={`mb-4 p-3 rounded-xl text-sm font-medium flex items-start gap-2 ${createMsg.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/20'}`}>
                {createMsg.text}
              </div>
            )}

            <form onSubmit={handleCreateInstructor} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">First Name</label>
                  <input required value={newInstructor.first_name} onChange={e => setNewInstructor({...newInstructor, first_name: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Last Name</label>
                  <input required value={newInstructor.last_name} onChange={e => setNewInstructor({...newInstructor, last_name: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Email</label>
                <input required type="email" value={newInstructor.email} onChange={e => setNewInstructor({...newInstructor, email: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Password</label>
                <div className="relative">
                  <input required type={showPass ? 'text' : 'password'} value={newInstructor.password} onChange={e => setNewInstructor({...newInstructor, password: e.target.value})} minLength={6} className="w-full px-3 py-2 pr-10 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-primary">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Course Title</label>
                <input value={newInstructor.department} onChange={e => setNewInstructor({...newInstructor, department: e.target.value})} placeholder="e.g. React Mastery" className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm focus:outline-none focus:border-primary" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowCreate(false); setCreateMsg(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">Cancel</button>
                <button type="submit" disabled={creating} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-primary text-white hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                  {creating && <Loader2 className="w-4 h-4 animate-spin" />} Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary w-52" />
          </div>
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary text-text-heading dark:text-white">
            <option value="all">All Roles</option>
            <option value="user">User</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A1A17] text-sm focus:outline-none focus:border-primary text-text-heading dark:text-white">
            {departments.map(d => <option key={d} value={d} className="text-black">{d === 'all' ? 'All Groups' : d}</option>)}
          </select>
          <span className="text-xs text-gray-400 self-center">{filtered.length} of {users.length}</span>
        </div>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm shrink-0">
          <UserPlus className="w-4 h-4" /> Create Instructor
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
              <tr>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Name</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Email</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Student ID</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Uploaded ID</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Role</th>
                <th className="px-5 py-3.5 font-semibold text-text-heading dark:text-gray-200">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right text-text-heading dark:text-gray-200">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center">
                    <User className="w-10 h-10 mb-3 opacity-20" />
                    {search || roleFilter !== 'all' || deptFilter !== 'all' ? 'No users match your filters.' : 'No users found.'}
                  </div>
                </td></tr>
              ) : filtered.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-primary font-bold text-xs">{user.first_name?.[0]}{user.last_name?.[0]}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-text-heading dark:text-white">{user.first_name} {user.last_name}</p>
                        <p className="text-xs text-gray-400">{user.department || '—'} · {user.academic_year || '—'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 text-xs">{user.email}</td>
                  <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 text-xs font-mono">{user.student_id || '—'}</td>
                  <td className="px-5 py-3.5">
                    {user.id_url ? (
                      <button onClick={() => { setPreviewUrl(user.id_url); setPreviewName(`${user.first_name} ${user.last_name}`); }}
                        className="flex items-center gap-1.5 text-primary font-semibold text-xs bg-primary/10 hover:bg-primary/20 px-2.5 py-1.5 rounded-lg transition-colors">
                        <ZoomIn className="w-3.5 h-3.5" /> Preview
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs italic bg-gray-100 dark:bg-white/5 px-2.5 py-1.5 rounded-lg">No ID</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                      user.role === 'instructor' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300'}`}>
                      {user.role || 'user'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${(!user.status || user.status === 'active') ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                      {user.status || 'active'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => toggleStatus(user.id, user.status)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                        (!user.status || user.status === 'active')
                          ? 'bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-white/5 dark:hover:bg-white/10 dark:text-gray-300'
                          : 'bg-primary/10 hover:bg-primary/20 text-primary'}`}>
                      {(!user.status || user.status === 'active') ? 'Deactivate' : 'Activate'}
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
