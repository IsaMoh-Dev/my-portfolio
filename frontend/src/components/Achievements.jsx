import { Award, BadgeCheck, GraduationCap, ExternalLink } from 'lucide-react';

const kindConfig = {
  certification: { icon: BadgeCheck, label: 'Certification' },
  achievement: { icon: Award, label: 'Achievement' },
  education: { icon: GraduationCap, label: 'Education' },
};

export default function Achievements({ achievements = [] }) {
  if (achievements.length === 0) return null;

  const groups = {
    certification: achievements.filter((a) => a.kind === 'certification'),
    achievement: achievements.filter((a) => a.kind === 'achievement'),
    education: achievements.filter((a) => a.kind === 'education'),
  };

  return (
    <section id="achievements" className="py-24 section-achievements relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-accent/5 bottom-[-10%] left-[-8%]" aria-hidden="true" />

      <div className="section-container max-w-5xl">
        <div className="reveal mb-12">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">
            Achievements & <span className="text-gradient">Certifications</span>
          </h2>
        </div>

        <div className="space-y-10">
          {Object.entries(groups)
            .filter(([, items]) => items.length > 0)
            .map(([kind, items]) => {
              const config = kindConfig[kind];
              const Icon = config.icon;
              return (
                <div key={kind} className="reveal">
                  <div className="flex items-center gap-2.5 mb-5">
                    <Icon size={16} className="text-accent" />
                    <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                      {config.label}s
                    </h3>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((a) => (
                      <a
                        key={a._id}
                        href={a.url || undefined}
                        target={a.url ? '_blank' : undefined}
                        rel={a.url ? 'noopener noreferrer' : undefined}
                        className={`card card-hover p-5 ${a.url ? '' : 'cursor-default'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium text-sm leading-snug">{a.title}</p>
                            {a.issuer && (
                              <p className="text-xs text-gray-500 mt-1">{a.issuer}</p>
                            )}
                            {a.date && (
                              <p className="text-xs text-gray-600 mt-1">
                                {new Date(a.date).toLocaleDateString(undefined, {
                                  year: 'numeric', month: 'short',
                                })}
                              </p>
                            )}
                          </div>
                          {a.url ? (
                            <ExternalLink size={14} className="text-accent shrink-0 mt-1" />
                          ) : (
                            <Icon size={16} className="text-accent/60 shrink-0 mt-1" />
                          )}
                        </div>
                        {a.description && (
                          <p className="text-xs text-gray-400 mt-3 leading-relaxed line-clamp-3">
                            {a.description}
                          </p>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
