import { MapPin, Briefcase, FolderKanban, Users, Download, Sparkles } from 'lucide-react';
import GithubActivity from './GithubActivity';

const statConfig = {
  projects: { icon: FolderKanban, label: 'Projects Built' },
  experience: { icon: Briefcase, label: 'Years Experience' },
  clients: { icon: Users, label: 'Happy Clients' },
};

export default function About({ profile }) {
  const stats = Object.entries(profile?.stats || {}).filter(([, value]) => value > 0);

  return (
    <section id="about" className="py-24 section-about relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-accent/5 top-10 left-[-10%]" aria-hidden="true" />

      <div className="section-container max-w-5xl">
        <div className="reveal mb-12">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="icon-tile mb-6">
              <Sparkles size={20} />
            </div>
            <p className="text-gray-300 leading-relaxed text-lg">
              {profile?.bio || 'Passionate developer crafting scalable applications.'}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              {profile?.location && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin size={15} className="text-accent" />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile?.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm py-2 px-4"
                >
                  <Download size={15} />
                  Download CV
                </a>
              )}
            </div>

            <GithubActivity githubUrl={profile?.social?.github} />
          </div>

          {stats.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 reveal reveal-delay-2">
              {stats.map(([key, value]) => {
                const config = statConfig[key];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <div key={key} className="card card-hover p-5 flex items-center gap-4">
                    <div className="icon-tile shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gradient">{value}+</p>
                      <p className="text-sm text-gray-500">{config.label}</p>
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
