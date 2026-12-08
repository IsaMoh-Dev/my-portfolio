import { MapPin, Briefcase, FolderKanban, Users, Download } from 'lucide-react';

const statConfig = {
  projects:   { icon: FolderKanban, label: 'Projects Built' },
  experience: { icon: Briefcase,    label: 'Years Experience' },
  clients:    { icon: Users,        label: 'Happy Clients' },
};

export default function About({ profile }) {
  const stats = Object.entries(profile?.stats || {}).filter(([, value]) => value > 0);

  return (
    <section
      id="about"
      className="py-24 relative"
      style={{ background: '#ffffff', position: 'relative', zIndex: 1 }}
    >
      <div className="section-container max-w-5xl">

        {/* Section label */}
        <div className="reveal mb-10">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">

          {/* Bio — solid text, no icon clutter */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <p
              className="leading-relaxed text-lg"
              style={{ color: '#374151', fontWeight: 400 }}
            >
              {profile?.bio || 'Passionate developer crafting scalable applications.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              {profile?.location && (
                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ color: '#6b7280' }}
                >
                  <MapPin size={15} style={{ color: '#14b8a6' }} />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile?.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ fontSize: '0.8125rem', padding: '8px 18px' }}
                >
                  <Download size={15} />
                  Download CV
                </a>
              )}
            </div>
          </div>

          {/* Stat cards */}
          {stats.length > 0 && (
            <div className="flex flex-col gap-4 reveal reveal-delay-2">
              {stats.map(([key, value]) => {
                const config = statConfig[key];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <div
                    key={key}
                    className="card-hover"
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e8edf5',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      boxShadow: '0 2px 12px rgba(26,35,64,0.06)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <div className="icon-tile shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p
                        className="text-3xl font-black text-gradient"
                        style={{ lineHeight: 1.1 }}
                      >
                        {value}+
                      </p>
                      <p style={{ fontSize: '0.8125rem', color: '#6b7280', marginTop: 2 }}>
                        {config.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
