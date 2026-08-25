import { Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';

export default function Hero({ profile }) {
  const social = profile?.social || {};
  const initials = profile?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2) || '?';

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 hero-gradient">
      <div className="section-container py-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center max-w-5xl">
          <div>
            <p className="mb-2 text-accent text-sm font-medium tracking-wide">Hello, I'm</p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-3">
              {profile?.name || 'Your Name'}
            </h1>

            <h2 className="text-xl sm:text-2xl font-medium text-gray-300 mb-3">
              {profile?.title || 'Full Stack Developer'}
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6 max-w-lg">
              {profile?.tagline || 'Building modern web apps with MERN'}
            </p>

            {profile?.location && (
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <MapPin size={15} className="text-accent" />
                <span>{profile.location}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
            </div>

            <div className="flex items-center gap-3">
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
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="social-link" aria-label="Email">
                  <Mail size={18} />
                </a>
              )}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent/40 to-primary-600/40 blur-sm" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-accent/30 bg-dark-800">
                {profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl font-bold text-accent bg-dark-800">
                    {initials}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
