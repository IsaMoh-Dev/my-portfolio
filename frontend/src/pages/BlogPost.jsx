import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { getBlogPost, getProfile } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function BlogPost() {
  const { slug } = useParams();
  const { data: post, loading, error } = useFetch(() => getBlogPost(slug), [slug]);
  const { data: profile } = useFetch(getProfile);

  usePageMeta(
    post
      ? { title: `${post.title} | Blog`, description: post.excerpt || post.title }
      : {}
  );

  if (loading) return <LoadingSpinner label="Loading article..." />;

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950 hero-gradient px-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-white mb-2">Post not found</p>
          <p className="text-gray-400 text-sm mb-6">It may be unpublished or the link is wrong.</p>
          <Link to="/blog" className="btn-primary">
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = (post.content || '').split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar profile={profile} sections={{}} />
      <div className="hero-gradient relative">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="section-container max-w-3xl py-24 relative">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent-light transition-colors mb-8"
          >
            <ArrowLeft size={15} />
            Back to blog
          </Link>

          <p className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
            <Calendar size={13} className="text-accent" />
            {new Date(post.publishedAt || post.createdAt).toLocaleDateString(undefined, {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-lg text-gray-400 leading-relaxed border-l-2 border-accent/40 pl-4 mb-8">
              {post.excerpt}
            </p>
          )}

          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {post.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-accent/8 text-accent-light/90 border border-accent/15">
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {post.coverImage && (
        <div className="section-container max-w-3xl mb-12">
          <div className="rounded-xl overflow-hidden border border-white/10">
            <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
          </div>
        </div>
      )}

      <article className="section-container max-w-3xl pb-24">
        <div className="space-y-6">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-gray-300 leading-relaxed text-lg">
              {p}
            </p>
          ))}
        </div>
      </article>
      <Footer profile={profile} />
    </div>
  );
}
