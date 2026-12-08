import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import DashboardOverview from '../../components/admin/DashboardOverview';
import ProfileForm from '../../components/admin/ProfileForm';
import SkillsManager from '../../components/admin/SkillsManager';
import ProjectsManager from '../../components/admin/ProjectsManager';
import AchievementsManager from '../../components/admin/AchievementsManager';
import TestimonialsManager from '../../components/admin/TestimonialsManager';
import ServicesManager from '../../components/admin/ServicesManager';
import BlogManager from '../../components/admin/BlogManager';
import MessagesManager from '../../components/admin/MessagesManager';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  const panels = {
    overview: <DashboardOverview />,
    profile: <ProfileForm />,
    skills: <SkillsManager />,
    projects: <ProjectsManager />,
    achievements: <AchievementsManager />,
    testimonials: <TestimonialsManager />,
    services: <ServicesManager />,
    blog: <BlogManager />,
    messages: <MessagesManager />,
  };

  return (
    <AdminLayout activeTab={tab} onTabChange={setTab}>
      {panels[tab]}
    </AdminLayout>
  );
}
