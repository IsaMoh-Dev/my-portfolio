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
  const { data: profile, loading: profileLoading } = useFetch(getProfile);
  const { data: projects, loading: projectsLoading } = useFetch(getProjects);
  const { data: skills, loading: skillsLoading } = useFetch(getSkills);

  if (profileLoading) return <LoadingSpinner />;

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
