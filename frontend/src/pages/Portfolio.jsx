import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Testimonials from '../components/Testimonials';
import Services from '../components/Services';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { useFetch } from '../hooks/useFetch';
import { useReveal } from '../hooks/useReveal';
import {
  getProfile, getProjects, getSkills, getTestimonials, getAchievements, getServices, recordVisit,
} from '../services/api';

export default function Portfolio() {
  const { data: profile, loading: profileLoading, error: profileError } = useFetch(getProfile);
  const { data: projects, loading: projectsLoading, error: projectsError } = useFetch(getProjects);
  const { data: skills, loading: skillsLoading, error: skillsError } = useFetch(getSkills);
  const { data: testimonials } = useFetch(getTestimonials);
  const { data: achievements } = useFetch(getAchievements);
  const { data: services } = useFetch(getServices);

  // Scroll-reveal animations for all `.reveal` elements.
  useReveal();

  // Record one visit per browser session (self-hosted analytics).
  useEffect(() => {
    if (!sessionStorage.getItem('visitRecorded')) {
      sessionStorage.setItem('visitRecorded', '1');
      recordVisit();
    }
  }, []);

  if (profileLoading) return <LoadingSpinner />;

  if (profileError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4 hero-gradient">
        <div className="text-center max-w-md">
          <p className="text-2xl font-bold text-white mb-2">Unable to load portfolio</p>
          <p className="text-gray-400 text-sm">
            The server could not be reached. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const projectsList = !projectsLoading && !projectsError ? projects || [] : [];
  const skillsList = !skillsLoading && !skillsError ? skills || [] : [];

  return (
    <div className="min-h-screen">
      <Navbar
        profile={profile}
        sections={{
          services: (services || []).length > 0,
          skills: skillsList.length > 0,
          projects: projectsList.length > 0,
          testimonials: (testimonials || []).length > 0,
        }}
      />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        {skillsList.length > 0 && <Skills skills={skillsList} />}
        {projectsList.length > 0 && <Projects projects={projectsList} />}
        <Services services={services || []} />
        <Achievements achievements={achievements || []} />
        <Testimonials testimonials={testimonials || []} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
