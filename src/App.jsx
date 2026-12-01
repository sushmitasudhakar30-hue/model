import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout.jsx';
import Preloader from './components/layout/Preloader.jsx';
import { useStore } from './store/useStore.js';
// Route-based code splitting
const Home = lazy(() => import('./pages/Home.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const Lookbook = lazy(() => import('./pages/Lookbook.jsx'));
const CompCard = lazy(() => import('./pages/CompCard.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const gallery = (title, category) => <GalleryPage title={title} category={category} />;
export default function App() {
  const preloaded = useStore((s) => s.preloaded);
  const theme = useStore((s) => s.theme);
  const { pathname } = useLocation();
  useEffect(() => { document.documentElement.classList.toggle('light', theme === 'light'); }, [theme]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <AnimatePresence>{!preloaded && <Preloader key="pre" />}</AnimatePresence>
      <Layout>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes location={useLocation()} key={pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={gallery('Portfolio', 'all')} />
            <Route path="/fashion" element={gallery('Fashion', 'fashion')} />
            <Route path="/editorials" element={gallery('Editorials', 'editorials')} />
            <Route path="/campaigns" element={gallery('Campaigns', 'campaigns')} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/lookbook" element={<Lookbook />} />
            <Route path="/comp-card" element={<CompCard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </>
  );
}
