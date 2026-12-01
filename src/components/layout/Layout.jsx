import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import Cursor from '../animations/Cursor.jsx';
import ScrollProgress from '../animations/ScrollProgress.jsx';
import Particles from '../animations/Particles.jsx';
import CommandPalette from '../ui/CommandPalette.jsx';
import Toasts from '../ui/Toasts.jsx';
import useLenis from '../../hooks/useLenis.js';
export default function Layout({ children }) {
  useLenis(); const { pathname } = useLocation();
  return (<>
    <a href="#main" className="skip label">Skip to content</a>
    <div className="grain" aria-hidden /><div className="vignette" aria-hidden /><div className="frame" aria-hidden />
    <ScrollProgress /><Cursor /><Particles /><Navbar /><Toasts /><CommandPalette />
    {/* Gold curtain wipe on every route change */}
    <motion.div key={'c' + pathname} className="fixed inset-0 z-[140] bg-gold pointer-events-none origin-top" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: .8, ease: [.77, 0, .18, 1] }} />
    <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3, duration: .6 }}>{children}</motion.main>
    <Footer />
  </>);
}
