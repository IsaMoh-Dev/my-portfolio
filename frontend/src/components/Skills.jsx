import { useState } from 'react';

function SkillCard({ skill }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="card card-hover p-5 flex flex-col items-center gap-3 text-center group">
      <div className="w-14 h-14 rounded-xl bg-dark-800/80 border border-white/5 flex items-center justify-center overflow-hidden group-hover:border-accent/20 transition-colors">
        {skill.icon && !imgFailed ? (
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-10 h-10 object-contain"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="text-xl font-bold text-gradient">
            {skill.name.slice(0, 2)}
          </span>
        )}
      </div>
      <p className="text-sm font-medium text-gray-200 group-hover:text-accent-light transition-colors leading-tight">
        {skill.name}
      </p>
    </div>
  );
}

export default function Skills({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  if (skills.length === 0) return null;

  // Build unique ordered category list
  const categories = ['All', ...new Set(skills.map((s) => s.category || 'Other'))];

  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter((s) => (s.category || 'Other') === activeCategory);

  return (
    <section id="skills" className="py-24 section-skills relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-primary-600/8 bottom-[-10%] right-[-8%]" aria-hidden="true" />

      <div className="section-container max-w-6xl">
        <div className="reveal mb-10">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl">
            The tools and technologies I use to design, build, and ship applications.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="reveal flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-accent text-dark-950 border-accent shadow-glow-sm'
                  : 'text-gray-400 border-white/10 hover:border-accent/30 hover:text-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map((skill, i) => (
            <div key={skill._id} className={`reveal reveal-delay-${(i % 4) + 1}`}>
              <SkillCard skill={skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
