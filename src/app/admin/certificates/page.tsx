'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Award, Plus, Trash2, ExternalLink, Search, CheckCircle2, XCircle, User } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  // Student lookup state
  const [fetchingStudent, setFetchingStudent] = useState(false);
  const [fetchedStudent, setFetchedStudent] = useState<any | null>(null);
  const [fetchError, setFetchError] = useState('');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [newCert, setNewCert] = useState({
    student_id: '',
    student_name: '',
    course_name: '',
    type: 'course',
    certificate_number: '',
    issue_date: new Date().toISOString().split('T')[0],
    image_url: ''
  });

  useEffect(() => { fetchCertificates(); }, []);

  async function fetchCertificates() {
    try {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setCertificates(data || []);
    } catch (error) {
      console.error('Error fetching certificates:', error);
    } finally {
      setLoading(false);
    }
  }

  // Auto-fetch student when student_id changes (debounced)
  function handleStudentIdChange(value: string) {
    setNewCert(prev => ({ ...prev, student_id: value, student_name: '' }));
    setFetchedStudent(null);
    setFetchError('');

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!value.trim()) return;

    debounceRef.current = setTimeout(() => lookupStudent(value.trim()), 500);
  }

  async function lookupStudent(id: string) {
    if (!supabase) return;
    setFetchingStudent(true);
    setFetchError('');
    setFetchedStudent(null);

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('first_name, last_name, email, department, academic_year, student_id')
        .eq('student_id', id)
        .single();

      if (error || !data) {
        setFetchError('No student found with this ID. Check and try again.');
        setNewCert(prev => ({ ...prev, student_name: '' }));
      } else {
        setFetchedStudent(data);
        setNewCert(prev => ({
          ...prev,
          student_name: `${data.first_name} ${data.last_name}`
        }));
      }
    } catch {
      setFetchError('Error looking up student. Please try again.');
    } finally {
      setFetchingStudent(false);
    }
  }

  function generateNumber() {
    const rand = Math.random().toString(36).substring(2, 9).toUpperCase();
    const year = new Date().getFullYear();
    const prefix = newCert.type === 'hackathon' ? 'TT-HK' : 'TT-CR';
    setNewCert(prev => ({ ...prev, certificate_number: `${prefix}-${year}-${rand}` }));
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    if (!newCert.certificate_number) { alert('Please generate a certificate number first.'); return; }
    if (!newCert.image_url) { alert('Please upload a certificate image.'); return; }
    if (!fetchedStudent) { alert('Please enter a valid Student ID and wait for the student to be found.'); return; }
    setSaving(true);
    try {
      const { data, error } = await supabase
        .from('certificates')
        .insert([{
          student_id: newCert.student_id,
          student_name: newCert.student_name,
          course_name: newCert.course_name,
          type: newCert.type,
          certificate_number: newCert.certificate_number,
          issue_date: newCert.issue_date,
          image_url: newCert.image_url,
        }])
        .select()
        .single();

      if (error) {
        console.error('Certificate insert error:', JSON.stringify(error));
        throw new Error(error.message || 'Database error.');
      }
      if (data) {
        setCertificates([data, ...certificates]);
        setIsCreating(false);
        setFetchedStudent(null);
        setFetchError('');
        setNewCert({ student_id: '', student_name: '', course_name: '', type: 'course', certificate_number: '', issue_date: new Date().toISOString().split('T')[0], image_url: '' });
      }
    } catch (error: any) {
      alert(error.message || 'Failed to issue certificate.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this certificate?')) return;
    if (!supabase) return;
    const { error } = await supabase.from('certificates').delete().eq('id', id);
    if (!error) setCertificates(certificates.filter(c => c.id !== id));
  }

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-end items-center">
        <button onClick={() => setIsCreating(!isCreating)} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-bold hover:bg-accent-hover text-sm">
          <Plus className="w-4 h-4" /> Issue Certificate
        </button>
      </div>

      {isCreating && (
        <div className="bg-white dark:bg-[#0A1A17] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-white/10">
          <form onSubmit={handleCreate} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left: form fields */}
              <div className="space-y-4">
                {/* Type */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Certificate Type</label>
                  <select value={newCert.type} onChange={e => setNewCert({...newCert, type: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm text-text-heading dark:text-white">
                    <option value="course" className="text-black">📚 Course Completion</option>
                    <option value="hackathon" className="text-black">🏆 Hackathon Achievement</option>
                  </select>
                </div>

                {/* Student ID — auto-fetch */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Student ID Number *</label>
                  <div className="relative">
                    <input
                      required
                      type="text"
                      placeholder="e.g. DBU/0123/14"
                      value={newCert.student_id}
                      onChange={e => handleStudentIdChange(e.target.value)}
                      className={`w-full px-4 py-2 pr-10 rounded-xl border text-sm transition-colors ${
                        fetchedStudent
                          ? 'border-green-400 dark:border-green-500 bg-green-50 dark:bg-green-900/10'
                          : fetchError
                          ? 'border-red-400 dark:border-red-500 bg-red-50 dark:bg-red-900/10'
                          : 'border-gray-200 dark:border-white/10 bg-transparent'
                      }`}
                    />
                    <div className="absolute inset-y-0 right-3 flex items-center">
                      {fetchingStudent && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
                      {fetchedStudent && !fetchingStudent && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                      {fetchError && !fetchingStudent && <XCircle className="w-4 h-4 text-red-500" />}
                    </div>
                  </div>

                  {/* Student found card */}
                  {fetchedStudent && (
                    <div className="mt-2 flex items-center gap-3 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-500/30">
                      <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text-heading dark:text-white">{fetchedStudent.first_name} {fetchedStudent.last_name}</p>
                        <p className="text-xs text-gray-500">{fetchedStudent.department} · {fetchedStudent.academic_year} · {fetchedStudent.email}</p>
                      </div>
                    </div>
                  )}

                  {/* Error message */}
                  {fetchError && !fetchingStudent && (
                    <p className="mt-2 text-xs text-red-500 font-medium flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> {fetchError}
                    </p>
                  )}
                </div>

                {/* Student Name (auto-filled, read-only) */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Student Full Name</label>
                  <input
                    type="text"
                    readOnly
                    value={newCert.student_name}
                    placeholder="Auto-filled from Student ID above"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm text-gray-500 cursor-not-allowed"
                  />
                </div>

                {/* Course / Achievement */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">
                    {newCert.type === 'hackathon' ? 'Hackathon Name *' : 'Course Name *'}
                  </label>
                  <input required type="text"
                    placeholder={newCert.type === 'hackathon' ? 'e.g. National AI Hackathon 2025' : 'e.g. Full-Stack Web Development'}
                    value={newCert.course_name} onChange={e => setNewCert({...newCert, course_name: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
                </div>

                {/* Issue Date */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Issue Date *</label>
                  <input required type="date" value={newCert.issue_date}
                    onChange={e => setNewCert({...newCert, issue_date: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent text-sm" />
                </div>

                {/* Certificate Number */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Certificate Number</label>
                  <div className="flex gap-2">
                    <input readOnly type="text" value={newCert.certificate_number} placeholder="Click Generate →"
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm font-mono text-gray-500" />
                    <button type="button" onClick={generateNumber}
                      className="shrink-0 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 px-3 rounded-xl text-sm font-bold transition-colors">
                      Generate
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: certificate image upload */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500">Certificate Image *</label>
                <p className="text-xs text-gray-400">Upload the certificate design (JPG/PNG). Students will download this image.</p>
                <div className="flex-1 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 p-3">
                  <ImageUpload
                    value={newCert.image_url}
                    onChange={(url) => setNewCert(prev => ({ ...prev, image_url: url }))}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-gray-100 dark:border-white/10">
              <button type="button" onClick={() => { setIsCreating(false); setFetchedStudent(null); setFetchError(''); }} className="px-4 py-2 text-sm text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              <button type="submit" disabled={saving || !fetchedStudent} className="bg-primary text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Issue Certificate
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
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Cert #</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Student ID</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Name</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Course / Event</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Type</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Date</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200">Image</th>
                <th className="px-5 py-4 font-semibold text-text-heading dark:text-gray-200 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {certificates.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                  <td className="px-5 py-4 font-mono text-xs font-bold text-gray-500 dark:text-gray-400">{c.certificate_number}</td>
                  <td className="px-5 py-4 font-bold text-primary text-xs">{c.student_id || '—'}</td>
                  <td className="px-5 py-4 font-bold text-text-heading dark:text-white">{c.student_name}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-gray-400">{c.course_name}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${c.type === 'hackathon' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                      {c.type === 'hackathon' ? '🏆 Hackathon' : '📚 Course'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-500 dark:text-gray-400">{c.issue_date}</td>
                  <td className="px-5 py-4">
                    {c.image_url ? (
                      <a href={c.image_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary hover:underline text-xs font-bold">
                        View <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : <span className="text-xs text-gray-400 italic">No image</span>}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {certificates.length === 0 && (
                <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-500">No certificates issued yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
