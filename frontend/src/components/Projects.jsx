import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, FolderKanban, Star, Search, ArrowRight } from 'lucide-react';

const categoryLabels = {
  fullstack: 'Full Stack',
  web: 'Web',
  ai: 'AI / ML',
  mobile: 'Mobile',
  design: 'Design',
  other: 'Other',
};

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = project.image && !imageFailed;

  return (
    <article
      className={`card card-hover overflow-hidden group reveal reveal-delay-${(index % 3) + 1} flex flex-col`}
    >
      {project.image && (
        <div className="relative h-52 overflow-hidden bg-dark-800">
          {hasImage ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900">
              <div className="icon-tile scale-150">
                <FolderKanban size={22} />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent opacity-60" aria-hidden="true" />
          {project.featured && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-dark-950/80 backdrop-blur-sm text-accent-light border border-accent/30 shadow-glow-sm">
              <Star size={11} />
              Featured
            </span>
          )}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-lg font-semibold group-hover:text-accent-light transition-colors">
            {project.title}
          </h3>
          {project.category && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-accent/8 text-accent-light/90 border border-accent/15 shrink-0">
              {categoryLabels[project.category] || project.category}
            </span>
          )}
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-0.5 rounded bg-accent/8 text-accent-light/90 border border-accent/15"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <span className="text-xs px-2 py-0.5 text-gray-500">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
          <Link
            to={`/projects/${project._id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light hover:text-cyan-glow transition-colors"
          >
            View Details
            <ArrowRight size={14} />
          </Link>
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              <Github size={14} />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects = [] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    return ['all', ...cats];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const haystack = [p.title, p.description, ...(p.techStack || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, query, category]);

  const hasFilterUI = projects.length > 3 || categories.length > 2;

  return (
    <section id="projects" className="py-24 section-projects relative overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-accent/5 top-[-5%] left-[-10%]" aria-hidden="true" />

      <div className="section-container max-w-6xl">
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-eyebrow">Work</span>
            <h2 className="section-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs">
            A selection of things I've designed and built.
          </p>
        </div>

        {hasFilterUI && (
          <div className="reveal mb-8 flex flex-col sm:flex-row gap-4 sm:items-center">
            <div className="relative flex-1 max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="input-field pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm border transition-all duration-200 ${
                    category === cat
                      ? 'bg-accent/15 text-accent-light border-accent/40 shadow-glow-sm'
                      : 'text-gray-400 border-white/10 hover:border-accent/25 hover:text-gray-200'
                  }`}
                >
                  {cat === 'all' ? 'All' : categoryLabels[cat] || cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="card p-10 text-center reveal">
            <div className="icon-tile mx-auto mb-4 scale-150">
              <FolderKanban size={22} />
            </div>
            <p className="text-gray-400 text-sm">
              {projects.length === 0
                ? 'Projects will appear here once added from the admin panel.'
                : 'No projects match your search.'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
