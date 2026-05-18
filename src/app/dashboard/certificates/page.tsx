'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Loader2, Award, Download, BookOpen, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardCertificatesPage() {
  const router = useRouter();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [activeType, setActiveType] = useState<'all' | 'course' | 'hackathon'>('all');
  const [preview, setPreview] = useState<any>(null);

  useEffect(() => {
    async function load() {
      if (!supabase) { router.push('/login'); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }

      // Get profile to get student_id
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setProfile(profileData);

      if (profileData?.student_id) {
        // Match certificates by student_id
        const { data: certs } = await supabase
          .from('certificates')
          .select('*')
          .eq('student_id', profileData.student_id)
          .order('created_at', { ascending: false });
        setCertificates(certs || []);
      }

      setLoading(false);
    }
    load();
  }, [router]);

  function handleDownload(cert: any) {
    if (!cert.image_url) { alert('No certificate image available.'); return; }
    const link = document.createElement('a');
    link.href = cert.image_url;
    link.download = `${cert.certificate_number || 'certificate'}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const displayed = activeType === 'all' ? certificates : certificates.filter(c => c.type === activeType);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-4">

        <div className="flex gap-2">
          {(['all', 'course', 'hackathon'] as const).map(t => (
            <button key={t} onClick={() => setActiveType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${activeType === t ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}>
              {t === 'all' ? 'All' : t === 'course' ? '📚 Courses' : '🏆 Hackathons'}
            </button>
          ))}
        </div>
      </div>

      {/* No student ID warning */}
      {!profile?.student_id && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-400 text-sm font-medium">
          ⚠️ Your Student ID is not set. Please update your <a href="/dashboard/profile" className="underline font-bold">profile</a> with your Student ID so your certificates can be linked to your account.
        </div>
      )}

      {/* Empty state */}
      {displayed.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Award className="w-10 h-10 text-primary/50" />
          </div>
          <p className="text-lg font-bold text-gray-500 dark:text-gray-400 mb-2">No certificates yet</p>
          <p className="text-sm">Complete courses or participate in hackathons to earn certificates!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {displayed.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {/* Certificate Image Preview */}
              <div
                className="relative h-44 bg-gradient-to-br from-primary/20 to-emerald-500/20 cursor-pointer overflow-hidden"
                onClick={() => setPreview(cert)}
              >
                {cert.image_url ? (
                  <>
                    <img
                      src={cert.image_url}
                      alt={cert.course_name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <span className="text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-3 py-1 rounded-full">Click to Preview</span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    {cert.type === 'hackathon' ? (
                      <Trophy className="w-14 h-14 text-amber-400/60" />
                    ) : (
                      <BookOpen className="w-14 h-14 text-primary/60" />
                    )}
                    <p className="text-xs text-gray-400 mt-2">No image uploaded</p>
                  </div>
                )}
                {/* Type badge */}
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full shadow-sm ${cert.type === 'hackathon' ? 'bg-amber-500 text-white' : 'bg-primary text-white'}`}>
                    {cert.type === 'hackathon' ? '🏆 Hackathon' : '📚 Course'}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-black text-text-heading dark:text-white text-base mb-1 line-clamp-1">{cert.course_name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Issued: {new Date(cert.issue_date).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-xs font-mono text-gray-400 mb-4 truncate">{cert.certificate_number}</p>

                <button
                  onClick={() => handleDownload(cert)}
                  disabled={!cert.image_url}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-white py-2.5 rounded-xl font-bold text-sm transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Certificate
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Fullscreen Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-4"
          onClick={() => setPreview(null)}
        >
          <div onClick={e => e.stopPropagation()} className="max-w-3xl w-full bg-white dark:bg-[#0A1A17] rounded-2xl overflow-hidden shadow-2xl">
            {preview.image_url && (
              <img src={preview.image_url} alt={preview.course_name} className="w-full object-contain max-h-[60vh]" />
            )}
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-text-heading dark:text-white">{preview.course_name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{preview.certificate_number} · {preview.issue_date}</p>
              </div>
              <button
                onClick={() => handleDownload(preview)}
                disabled={!preview.image_url}
                className="flex items-center gap-2 bg-primary hover:bg-accent-hover text-white px-4 py-2.5 rounded-xl font-bold text-sm shrink-0 transition-all"
              >
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>
          <p className="text-white/50 text-sm">Click outside to close</p>
        </div>
      )}
    </div>
  );
}
