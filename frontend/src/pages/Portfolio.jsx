import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { useFetch } from '../hooks/useFetch';
import { getProfile, getProjects, getSkills } from '../services/api';

export default function Portfolio() {
  const { data: profile, loading: profileLoading, error: profileError } = useFetch(getProfile);
  const { data: projects, loading: projectsLoading } = useFetch(getProjects);
  const { data: skills, loading: skillsLoading } = useFetch(getSkills);

  if (profileLoading) return <LoadingSpinner />;

  if (profileError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
        <div className="text-center max-w-md">
          <p className="text-2xl font-bold text-white mb-2">Unable to load portfolio</p>
          <p className="text-gray-400 text-sm">
            The server could not be reached. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        {!skillsLoading && <Skills skills={skills || []} />}
        {!projectsLoading && <Projects projects={projects || []} />}
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
