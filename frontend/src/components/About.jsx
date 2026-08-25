import { MapPin, Briefcase, FolderKanban, Users } from 'lucide-react';

const statConfig = {
  projects: { icon: FolderKanban, label: 'Projects Built' },
  experience: { icon: Briefcase, label: 'Years Experience' },
  clients: { icon: Users, label: 'Happy Clients' },
};

export default function About({ profile }) {
  const stats = Object.entries(profile?.stats || {}).filter(([, value]) => value > 0);

  return (
    <section id="about" className="py-20 section-alt">
      <div className="section-container max-w-5xl">
        <div className="mb-10">
          <span className="text-accent text-sm font-medium">About</span>
          <h2 className="text-3xl font-bold mt-1">Who I Am</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <p className="text-gray-300 leading-relaxed text-lg">
              {profile?.bio || 'Passionate developer crafting scalable applications.'}
            </p>
            {profile?.location && (
              <div className="flex items-center gap-2 text-gray-500 text-sm mt-5">
                <MapPin size={15} className="text-accent" />
                <span>{profile.location}</span>
              </div>
            )}
          </div>

          {stats.length > 0 && (
            <div className="space-y-4">
              {stats.map(([key, value]) => {
                const config = statConfig[key];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <div key={key} className="card p-4 flex items-center gap-4">
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{value}+</p>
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
