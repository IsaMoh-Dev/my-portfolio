import { ExternalLink, Github } from 'lucide-react';

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="py-20 section-alt">
      <div className="section-container max-w-5xl">
        <div className="mb-10">
          <span className="text-accent text-sm font-medium">Work</span>
          <h2 className="text-3xl font-bold mt-1">Projects</h2>
        </div>

        {projects.length === 0 ? (
          <p className="text-gray-500 text-sm card p-6">
            Projects will appear here once added from the admin panel.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <article key={project._id} className="card overflow-hidden group hover:border-accent/20 transition-colors">
                {project.image && (
                  <div className="h-40 overflow-hidden bg-dark-800">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="text-xs px-2 py-0.5 rounded bg-accent/15 text-accent shrink-0">Featured</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

                  {project.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-4">
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
                        <ExternalLink size={14} /> Live
                      </a>
                    )}
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white">
                        <Github size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
