const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools & DevOps',
  other: 'Other',
};

const categoryAccent = {
  frontend: 'border-blue-500/30 text-blue-400',
  backend: 'border-emerald-500/30 text-emerald-400',
  database: 'border-amber-500/30 text-amber-400',
  tools: 'border-purple-500/30 text-purple-400',
  other: 'border-gray-500/30 text-gray-400',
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
    <section id="skills" className="py-20">
      <div className="section-container max-w-5xl">
        <div className="mb-10">
          <span className="text-accent text-sm font-medium">Skills</span>
          <h2 className="text-3xl font-bold mt-1">Tech Stack</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="card p-5">
              <h3 className="text-sm font-medium text-gray-400 mb-4">
                {categoryLabels[category] || category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill._id || skill.name}
                    className={`px-3 py-1.5 rounded-lg text-sm border bg-white/[0.02] ${categoryAccent[category] || categoryAccent.other}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
