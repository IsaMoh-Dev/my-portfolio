import {
  Code2, Globe, Smartphone, Database, Bot, Paintbrush,
  Server, ShoppingCart, BarChart3, Shield, Wrench, Layers,
  Zap, Cloud, FileCode, Cpu, GraduationCap,
} from 'lucide-react';

// Map icon name string → Lucide component
const ICON_MAP = {
  Code2, Globe, Smartphone, Database, Bot, Paintbrush,
  Server, ShoppingCart, BarChart3, Shield, Wrench, Layers,
  Zap, Cloud, FileCode, Cpu, GraduationCap,
};

function ServiceIcon({ name }) {
  const Icon = ICON_MAP[name];
  if (Icon) return <Icon size={28} />;
  // Fallback: treat as emoji or short text
  return <span className="text-2xl leading-none">{name || '⚡'}</span>;
}

export default function Services({ services = [] }) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="py-24 section-skills relative overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-accent/6 top-[-5%] right-[-8%]" aria-hidden="true" />

      <div className="section-container max-w-6xl">
        <div className="reveal mb-12 text-center">
          <span className="section-eyebrow justify-center">Services</span>
          <h2 className="section-title">
            What I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Professional services I provide to help businesses and individuals build and grow their digital presence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service._id}
              className={`card card-hover p-6 reveal reveal-delay-${(i % 3) + 1} group`}
            >
              <div className="icon-tile mb-5 group-hover:bg-accent/20 transition-colors">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="text-lg font-semibold mb-3 group-hover:text-accent-light transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
