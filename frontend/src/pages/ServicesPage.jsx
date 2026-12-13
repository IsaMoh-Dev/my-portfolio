import { Link } from 'react-router-dom';
import {
  Code2, Globe, Smartphone, Database, Bot, Paintbrush,
  Server, ShoppingCart, BarChart3, Shield, Wrench, Layers,
  Zap, Cloud, FileCode, Cpu, ArrowLeft, ArrowRight, GraduationCap,
} from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { getServices } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useFetch as useFetchProfile } from '../hooks/useFetch';
import { getProfile } from '../services/api';

const ICON_MAP = {
  Code2, Globe, Smartphone, Database, Bot, Paintbrush,
  Server, ShoppingCart, BarChart3, Shield, Wrench, Layers,
  Zap, Cloud, FileCode, Cpu, GraduationCap,
};

function ServiceIcon({ name }) {
  const Icon = ICON_MAP[name];
  if (Icon) return <Icon size={32} />;
  return <span className="text-3xl">{name || '⚡'}</span>;
}

export default function ServicesPage() {
  const { data: profile } = useFetchProfile(getProfile);
  const { data: services, loading, error } = useFetch(getServices);

  usePageMeta({
    title: 'Services | Isa Mohammed',
    description: 'Professional web development and software services offered by Isa Mohammed.',
  });

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff' }}>
      <Navbar profile={profile} sections={{ services: true }} />

      {/* Page hero banner */}
      <section
        style={{
          background: 'linear-gradient(135deg, #1a2340 0%, #0f172a 100%)',
          paddingTop: '100px',
          paddingBottom: '64px',
        }}
      >
        <div className="section-container max-w-6xl">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: '#94a3b8' }}>
            <Link to="/" className="hover:text-teal-400 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#14b8a6' }}>Services</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4" style={{ color: '#ffffff' }}>
            My <span className="text-gradient">Services</span>
          </h1>
          <p className="text-lg max-w-xl" style={{ color: '#94a3b8' }}>
            Professional development services to help you build, scale, and ship your digital products.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20">
        <div className="section-container max-w-6xl">
          {loading ? (
            <LoadingSpinner label="Loading services..." />
          ) : error || !services?.length ? (
            <div className="text-center py-20">
              <div className="icon-tile mx-auto mb-4" style={{ display: 'inline-flex' }}>
                <Wrench size={28} />
              </div>
              <p style={{ color: '#64748b' }}>No services have been added yet.</p>
              <Link to="/" className="inline-flex items-center gap-2 mt-6 btn-outline text-sm">
                <ArrowLeft size={15} /> Back to portfolio
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div
                  key={service._id}
                  className="card reveal"
                  style={{
                    padding: '32px',
                    transitionDelay: `${(i % 3) * 0.08}s`,
                  }}
                >
                  <div className="icon-tile mb-6" style={{ display: 'inline-flex' }}>
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#1a2340' }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#f7f9fc', padding: '80px 0' }}>
        <div className="section-container max-w-3xl text-center">
          <h2 className="text-3xl font-black mb-4" style={{ color: '#1a2340' }}>
            Ready to work together?
          </h2>
          <p className="mb-8" style={{ color: '#64748b' }}>
            Have a project in mind? Let's discuss how I can help bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/#contact" className="btn-primary">
              Get In Touch <ArrowRight size={16} />
            </a>
            <Link to="/" className="btn-outline">
              <ArrowLeft size={16} /> Back to Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer profile={profile} />
    </div>
  );
}
