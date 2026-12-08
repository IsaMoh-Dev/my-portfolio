import { Quote, Star } from 'lucide-react';

function Avatar({ src, name }) {
  const initials = name?.split(' ').map((n) => n[0]).join('').slice(0, 2) || '?';
  return (
    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent/30 bg-dark-800 shrink-0">
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-accent font-bold">
          {initials}
        </div>
      )}
    </div>
  );
}

export default function Testimonials({ testimonials = [] }) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 section-testimonials relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-primary-600/8 top-[-10%] right-[-8%]" aria-hidden="true" />

      <div className="section-container max-w-6xl">
        <div className="reveal mb-12">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">
            Kind <span className="text-gradient">Words</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={t._id}
              className={`card card-hover p-6 reveal reveal-delay-${(i % 3) + 1} flex flex-col`}
            >
              <Quote size={22} className="text-accent/50 mb-4" />
              <blockquote className="text-gray-300 text-sm leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
                <Avatar src={t.avatar} name={t.name} />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{t.name}</p>
                  {(t.role || t.company) && (
                    <p className="text-xs text-gray-500 truncate">
                      {[t.role, t.company].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
                <span className="flex gap-0.5 ml-auto shrink-0" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, j) => (
                    <Star key={j} size={11} className="text-amber-400 fill-amber-400" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
