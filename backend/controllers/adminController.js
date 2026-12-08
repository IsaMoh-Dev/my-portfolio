import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import Service from '../models/Service.js';

// ── Profile ────────────────────────────────────────────────────────────────────

export const updateProfile = async (req, res) => {
  try {
    // Whitelist only known profile fields — never merge raw req.body onto the document
    const {
      name, title, tagline, bio, avatar, email, phone,
      location, resumeUrl, social, stats,
    } = req.body;

    const update = {
      ...(name      !== undefined && { name }),
      ...(title     !== undefined && { title }),
      ...(tagline   !== undefined && { tagline }),
      ...(bio       !== undefined && { bio }),
      ...(avatar    !== undefined && { avatar }),
      ...(email     !== undefined && { email }),
      ...(phone     !== undefined && { phone }),
      ...(location  !== undefined && { location }),
      ...(resumeUrl !== undefined && { resumeUrl }),
      ...(social    !== undefined && { social }),
      ...(stats     !== undefined && { stats }),
    };

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(update);
    } else {
      Object.assign(profile, update);
      await profile.save();
    }
    res.json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update profile' });
  }
};

// ── Skills ─────────────────────────────────────────────────────────────────────

export const createSkill = async (req, res) => {
  try {
    const { name, category, icon, order } = req.body;
    const skill = await Skill.create({ name, category, icon, order });
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create skill' });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const { name, category, icon, order } = req.body;
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { name, category, icon, order },
      { new: true, runValidators: true }
    );
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update skill' });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete skill' });
  }
};

// ── Projects ───────────────────────────────────────────────────────────────────

const PROJECT_FIELDS = [
  'title', 'description', 'content', 'image', 'screenshots',
  'category', 'techStack', 'liveUrl', 'githubUrl', 'featured', 'order',
];

function pickProjectFields(body) {
  const payload = {};
  PROJECT_FIELDS.forEach((field) => {
    if (body[field] !== undefined) payload[field] = body[field];
  });
  return payload;
}

export const createProject = async (req, res) => {
  try {
    const project = await Project.create(pickProjectFields(req.body));
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create project' });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      pickProjectFields(req.body),
      { new: true, runValidators: true }
    );
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update project' });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project' });
  }
};

// ── Contacts / Messages ────────────────────────────────────────────────────────

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
};

export const markContactRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!contact) return res.status(404).json({ message: 'Message not found' });
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update message' });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete message' });
  }
};

// ── Services ──────────────────────────────────────────────────────────────────

export const createService = async (req, res) => {
  try {
    const { title, description, icon, featured, order } = req.body;
    const service = await Service.create({ title, description, icon, featured, order });
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create service' });
  }
};

export const updateService = async (req, res) => {
  try {
    const { title, description, icon, featured, order } = req.body;
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { title, description, icon, featured, order },
      { new: true, runValidators: true }
    );
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update service' });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch {
    res.status(500).json({ message: 'Failed to delete service' });
  }
};
