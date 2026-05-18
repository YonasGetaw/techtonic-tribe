import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  if (!supabase) return notFound();

  const { data: post, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error || !post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden selection:bg-primary/30 flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/#blog" className="inline-flex items-center gap-2 text-primary hover:text-accent-hover font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blogs
          </Link>

          <header className="mb-12 text-center">
            <div className="mb-6 inline-block">
              <span className="px-4 py-1.5 text-sm font-bold rounded-full bg-primary text-white shadow-lg">
                Community
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-heading dark:text-white mb-8 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-text-body dark:text-gray-400 font-medium">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author || 'Anonymous'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(post.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>5 min read</span>
              </div>
            </div>
          </header>

          {post.image_url && (
            <div className="w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden mb-16 shadow-2xl">
              <img 
                src={post.image_url} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-accent-hover text-text-body dark:text-gray-300">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
