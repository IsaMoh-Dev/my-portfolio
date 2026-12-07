import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { useFetch } from '../hooks/useFetch';
import { useReveal } from '../hooks/useReveal';
import { getProfile, getProjects, getSkills } from '../services/api';

export default function Portfolio() {
  const { data: profile, loading: profileLoading, error: profileError } = useFetch(getProfile);
  const { data: projects, loading: projectsLoading, error: projectsError } = useFetch(getProjects);
  const { data: skills, loading: skillsLoading, error: skillsError } = useFetch(getSkills);

  // Scroll-reveal animations for all `.reveal` elements.
  useReveal();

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
      <Navbar profile={profile} hasSkills={skillsList.length > 0} hasProjects={projectsList.length > 0} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        {skillsList.length > 0 && <Skills skills={skillsList} />}
        {projectsList.length > 0 && <Projects projects={projectsList} />}
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
