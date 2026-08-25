import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const social = profile?.social || {};

  return (
    <footer className="border-t border-white/10 py-8 bg-dark-900/50">
      <div className="section-container max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {year} {profile?.name || 'Portfolio'}</p>
        <div className="flex items-center gap-4">
          {social.github && (
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <Github size={18} />
            </a>
          )}
          {social.linkedin && (
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <Linkedin size={18} />
            </a>
          )}
          {social.twitter && (
            <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Twitter / X">
              <Twitter size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
