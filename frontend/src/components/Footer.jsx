import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const social = profile?.social || {};

  return (
    <footer className="relative border-t border-white/10 py-10 bg-dark-900/60">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" aria-hidden="true" />

      <div className="section-container max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-gray-500">
        <div className="text-center sm:text-left">
          <p className="text-gray-300 font-semibold mb-1">
            {profile?.name || 'Portfolio'}<span className="text-gradient">.</span>
          </p>
          <p>&copy; {year} {profile?.name || 'Portfolio'}. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-4">
          {social.github && (
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={18} />
            </a>
          )}
          {social.linkedin && (
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          )}
          {social.twitter && (
            <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter / X">
              <Twitter size={18} />
            </a>
          )}
        </div>

        <a
          href="#home"
          aria-label="Back to top"
          className="icon-tile transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
        >
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
