// All data access lives here. Swap the mock branches for real Express calls later.
import axios from 'axios';
import projects from '../data/projects.json';
import posts from '../data/posts.json';
const http = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });
const mock = (v, ms = 450) => new Promise((r) => setTimeout(() => r(v), ms));
export const getProjects = (category) => mock(!category || category === 'all' ? projects : projects.filter((p) => p.category === category));
export const getProjectBySlug = async (slug) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error('Project not found');
  const i = projects.indexOf(p);
  return mock({ project: p, prev: projects[(i + projects.length - 1) % projects.length], next: projects[(i + 1) % projects.length] });
};
export const getPosts = () => mock(posts);
export const getPostBySlug = async (slug) => { const p = posts.find((x) => x.slug === slug); if (!p) throw new Error('Post not found'); return mock(p); };
export const sendContact = async (data) => {
  try { return (await http.post('/contact', data)).data; } catch { return mock({ ok: true, mock: true }, 900); }
};
