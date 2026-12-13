import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight, BookOpen } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { getBlogPosts, getProfile } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Blog() {
  const { data: posts, loading, error } = useFetch(getBlogPosts);
  const { data: profile } = useFetch(getProfile);

  usePageMeta({
    title: 'Blog | Isa Mohammed',
    description: 'Technical articles and notes on full stack development, AI and engineering.',
  });

  if (loading) return <LoadingSpinner label="Loading blog..." />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
        <p className="text-gray-400 text-sm">Failed to load blog posts. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar profile={profile} sections={{}} />
      <div className="hero-gradient relative">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="section-container max-w-4xl py-24 relative">
          <Link to="/" className="text-sm text-gray-400 hover:text-accent-light transition-colors">
            &larr; Back to portfolio
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-6 mb-3">
            Blog & <span className="text-gradient">Articles</span>
          </h1>
          <p className="text-gray-400 max-w-xl">
            Technical notes, tutorials and lessons learned from building software.
          </p>
        </div>
      </div>

      <div className="section-container max-w-4xl pb-24">
        {(!posts || posts.length === 0) ? (
          <div className="card p-10 text-center">
            <div className="icon-tile mx-auto mb-4 scale-150">
              <BookOpen size={22} />
            </div>
            <p className="text-gray-400 text-sm">No published posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <Link
                key={post._id}
                to={`/blog/${post.slug}`}
                className={`card card-hover overflow-hidden group reveal reveal-delay-${(i % 2) + 1} flex flex-col`}
              >
                {post.coverImage && (
                  <div className="h-44 overflow-hidden bg-dark-800">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold group-hover:text-accent-light transition-colors mb-2">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                  )}
                  {post.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {post.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-accent/8 text-accent-light/90 border border-accent/15">
                          <Tag size={9} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light mt-4">
                    Read article
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer profile={profile} />
    </div>
  );
}
