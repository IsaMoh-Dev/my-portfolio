const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools & DevOps',
  other: 'Other',
};

const categoryAccent = {
  frontend: {
    border: 'border-blue-500/30',
    text: 'text-blue-300',
    glow: 'hover:shadow-[0_0_16px_-4px_rgba(59,130,246,0.4)]',
    dot: 'bg-blue-400',
  },
  backend: {
    border: 'border-emerald-500/30',
    text: 'text-emerald-300',
    glow: 'hover:shadow-[0_0_16px_-4px_rgba(16,185,129,0.4)]',
    dot: 'bg-emerald-400',
  },
  database: {
    border: 'border-amber-500/30',
    text: 'text-amber-300',
    glow: 'hover:shadow-[0_0_16px_-4px_rgba(245,158,11,0.4)]',
    dot: 'bg-amber-400',
  },
  tools: {
    border: 'border-purple-500/30',
    text: 'text-purple-300',
    glow: 'hover:shadow-[0_0_16px_-4px_rgba(168,85,247,0.4)]',
    dot: 'bg-purple-400',
  },
  other: {
    border: 'border-gray-500/30',
    text: 'text-gray-300',
    glow: 'hover:shadow-[0_0_16px_-4px_rgba(107,114,128,0.4)]',
    dot: 'bg-gray-400',
  },
};

export default function Skills({ skills = [] }) {
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  if (skills.length === 0) return null;

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-primary-600/8 bottom-[-10%] right-[-8%]" aria-hidden="true" />

      <div className="section-container max-w-5xl">
        <div className="reveal mb-12">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl">
            The tools and technologies I use to design, build, and ship applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(grouped).map(([category, items], i) => {
            const accent = categoryAccent[category] || categoryAccent.other;
            return (
              <div key={category} className={`card p-6 reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="flex items-center gap-2.5 mb-5">
                  <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                    {categoryLabels[category] || category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {items.map((skill) => (
                    <span
                      key={skill._id || skill.name}
                      className={`px-3.5 py-1.5 rounded-lg text-sm border bg-white/[0.02] ${accent.border} ${accent.text} ${accent.glow} transition-all duration-300 hover:-translate-y-0.5 cursor-default`}
                    >
                      {skill.name}
                    </span>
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
