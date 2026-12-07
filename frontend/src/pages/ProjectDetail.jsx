import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { getProject } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ProjectDetail() {
  const { id } = useParams();
  const { data: project, loading, error } = useFetch(() => getProject(id), [id]);
  const [zoom, setZoom] = useState(null);

  usePageMeta(
    project
      ? {
          title: `${project.title} | Isa Mohammed`,
          description: project.description?.slice(0, 160),
        }
      : {}
  );

  if (loading) return <LoadingSpinner label="Loading project..." />;

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950 hero-gradient px-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-white mb-2">Project not found</p>
          <p className="text-gray-400 text-sm mb-6">It may have been removed or the link is wrong.</p>
          <Link to="/" className="btn-primary">
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = (project.content || '').split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="min-h-screen bg-dark-950">
      <div className="hero-gradient relative">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="section-container max-w-4xl py-24 sm:py-28 relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent-light transition-colors mb-8"
          >
            <ArrowLeft size={15} />
            Back to portfolio
          </Link>

          {project.image && (
            <div className="rounded-xl overflow-hidden border border-white/10 mb-8 shadow-glow-sm">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-96 object-cover"
              />
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">{project.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} className="text-accent" />
              {new Date(project.createdAt).toLocaleDateString(undefined, {
                year: 'numeric', month: 'long',
              })}
            </span>
            {project.category && (
              <span className="inline-flex items-center gap-1.5">
                <Tag size={14} className="text-accent" />
                <span className="capitalize">{project.category}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-4 mb-12">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <ExternalLink size={16} />
                View Live
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Github size={16} />
                Source Code
              </a>
            )}
          </div>

          {project.techStack?.length > 0 && (
            <div className="mb-12">
              <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-4">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-lg text-sm border border-accent/20 bg-accent/8 text-accent-light/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {paragraphs.length > 0 && (
        <section className="section-container max-w-3xl py-16">
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-gray-300 leading-relaxed text-lg">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      {project.screenshots?.length > 0 && (
        <section className="section-container max-w-4xl py-16 section-alt">
          <h2 className="section-title text-2xl sm:text-3xl mb-8 reveal">
            <span className="text-gradient">Screenshots</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {project.screenshots.map((shot, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setZoom(shot)}
                className="card overflow-hidden group"
              >
                <img
                  src={shot}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="section-container max-w-4xl py-12">
        <Link to="/" className="btn-outline">
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
      </div>

      {/* Screenshot lightbox */}
      {zoom && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoom(null)}
        >
          <img src={zoom} alt="Screenshot" className="max-w-full max-h-[90vh] rounded-lg" />
        </div>
      )}
    </div>
  );
}
