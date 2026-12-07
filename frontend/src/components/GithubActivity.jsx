import { useState, useEffect } from 'react';
import { Github, Star, GitFork } from 'lucide-react';

/**
 * Shows the latest public repositories from the GitHub profile.
 * Uses the unauthenticated public API — no token, no external service.
 * Fails silently (renders nothing) if the API is unreachable.
 */
export default function GithubActivity({ githubUrl }) {
  const [repos, setRepos] = useState(null);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    if (!githubUrl) return;
    const match = githubUrl.match(/github\.com\/([^/]+)/i);
    if (!match) return;
    const user = match[1];
    setUsername(user);

    fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=5`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(
            data.filter((r) => !r.fork).slice(0, 4)
          );
        }
      })
      .catch(() => {});
  }, [githubUrl]);

  if (!username || !repos || repos.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-4">
        <Github size={15} className="text-accent" />
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
          Latest GitHub Activity
        </h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover p-4"
          >
            <p className="text-sm font-medium text-accent-light truncate">{repo.name}</p>
            {repo.description && (
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{repo.description}</p>
            )}
            <div className="flex items-center gap-4 text-xs text-gray-500 mt-2.5">
              {repo.language && <span>{repo.language}</span>}
              <span className="inline-flex items-center gap-1">
                <Star size={11} />
                {repo.stargazers_count}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork size={11} />
                {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
