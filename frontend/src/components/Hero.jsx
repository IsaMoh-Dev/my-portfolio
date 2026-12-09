import { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Twitter, Download, Send, Instagram, Youtube, Globe } from 'lucide-react';

function SocialLinks({ social, email, size = 18 }) {
  const links = [
    { key: 'github',    icon: Github,    label: 'GitHub' },
    { key: 'linkedin',  icon: Linkedin,  label: 'LinkedIn' },
    { key: 'telegram',  icon: Send,      label: 'Telegram' },
    { key: 'twitter',   icon: Twitter,   label: 'Twitter / X' },
    { key: 'instagram', icon: Instagram, label: 'Instagram' },
    { key: 'youtube',   icon: Youtube,   label: 'YouTube' },
    { key: 'facebook',  icon: Globe,     label: 'Facebook' },
    { key: 'website',   icon: Globe,     label: 'Website' },
  ].filter((l) => social?.[l.key]);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {links.map(({ key, icon: Icon, label }) => (
        <a
          key={key}
          href={social[key]}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label={label}
        >
          <Icon size={size} />
        </a>
      ))}
      {email && (
        <a href={`mailto:${email}`} className="social-link" aria-label="Email">
          <Mail size={size} />
        </a>
      )}
    </div>
  );
}

export default function Hero({ profile }) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const social = profile?.social || {};
  const initials =
    profile?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2) || '?';
  const showAvatar = profile?.avatar && !avatarFailed;

  const cvUrl = profile?.resumeUrl || null;
  const cvFilename = `${profile?.name ? profile.name.replace(/\s+/g, '_') : 'CV'}_Resume.pdf`;

  // Fetch the PDF as a blob and trigger a named download.
  // This works with Cloudinary raw URLs which have no .pdf extension and
  // would otherwise be saved by the browser as a nameless file.
  const handleDownloadCV = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(cvUrl);
      const blob = await res.blob();
      // Force application/pdf so the browser saves it correctly
      const pdfBlob = new Blob([blob], { type: 'application/pdf' });
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = cvFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: open directly in a new tab
      window.open(cvUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 hero-gradient overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
      <div className="glow-orb w-96 h-96 bg-accent/10 top-[-10%] right-[-5%]" aria-hidden="true" />
      <div className="glow-orb w-72 h-72 bg-primary-600/10 bottom-[-15%] left-[-10%]" aria-hidden="true" />

      <div className="relative section-container py-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          <div className="animate-fade-in-up">
            <p className="inline-flex items-center gap-2.5 mb-5 text-sm font-medium text-slate-600 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-teal-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-teal-500" />
              </span>
              Available for opportunities
            </p>

            <p className="mb-2 text-teal-600 text-sm font-semibold tracking-widest uppercase">
              Hello, I'm
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-4" style={{ color: '#1a2340' }}>
              {profile?.name || 'Your Name'}
            </h1>

            <h2 className="text-xl sm:text-3xl font-semibold mb-5" style={{ color: '#334155' }}>
              {profile?.title || 'Full Stack Developer'}
            </h2>

            <p className="text-slate-500 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
              {profile?.tagline || 'Building modern web apps with MERN'}
            </p>

            {profile?.location && (
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-8">
                <MapPin size={15} className="text-teal-500" />
                <span>{profile.location}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-4 mb-8">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
              {cvUrl && (
                <button
                  onClick={handleDownloadCV}
                  className="btn-outline"
                >
                  <Download size={16} />
                  Download CV
                </button>
              )}
            </div>

            <SocialLinks social={social} email={profile?.email} />
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Rotating gradient ring */}
              <div
                className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(20,184,166,0.5)_60deg,rgba(34,211,238,0.4)_120deg,transparent_180deg,transparent_360deg)] animate-spin-slow"
                aria-hidden="true"
              />
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent/30 to-primary-600/30 blur-md" aria-hidden="true" />
              <div className="relative w-44 h-44 sm:w-60 sm:h-60 rounded-full overflow-hidden border-2 border-accent/40 bg-dark-800 shadow-glow-lg">
                {showAvatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl sm:text-6xl font-bold text-gradient bg-dark-800">
                    {initials}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden sm:flex justify-center mt-16" aria-hidden="true">
          <a href="#about" className="flex flex-col items-center gap-2 text-gray-600 hover:text-accent transition-colors">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <span className="block w-px h-10 bg-gradient-to-b from-accent/60 to-transparent animate-blink" />
          </a>
        </div>
      </div>
    </section>
  );
}
