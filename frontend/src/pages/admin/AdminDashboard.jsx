import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import ProfileForm from '../../components/admin/ProfileForm';
import SkillsManager from '../../components/admin/SkillsManager';
import ProjectsManager from '../../components/admin/ProjectsManager';
import MessagesManager from '../../components/admin/MessagesManager';

export default function AdminDashboard() {
  const [tab, setTab] = useState('profile');

  const panels = {
    profile: <ProfileForm />,
    skills: <SkillsManager />,
    projects: <ProjectsManager />,
    messages: <MessagesManager />,
  };

  return (
    <AdminLayout activeTab={tab} onTabChange={setTab}>
      {panels[tab]}
    </AdminLayout>
  );
}
