import { useState } from 'react';
import { ExternalLink, Github, FolderKanban, Star } from 'lucide-react';

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = project.image && !imageFailed;

  return (
    <article
      className={`card card-hover overflow-hidden group reveal reveal-delay-${(index % 2) + 1} flex flex-col`}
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
        <h3 className="text-lg font-semibold group-hover:text-accent-light transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-0.5 rounded bg-accent/8 text-accent-light/90 border border-accent/15"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-4 pt-4 border-t border-white/5">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light hover:text-cyan-glow transition-colors"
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
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="py-24 section-alt relative overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-accent/5 top-[-5%] left-[-10%]" aria-hidden="true" />

      <div className="section-container max-w-6xl">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-4">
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

        {projects.length === 0 ? (
          <div className="card p-10 text-center reveal">
            <div className="icon-tile mx-auto mb-4 scale-150">
              <FolderKanban size={22} />
            </div>
            <p className="text-gray-400 text-sm">
              Projects will appear here once added from the admin panel.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
