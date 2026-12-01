import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
const links = ['portfolio', 'fashion', 'editorials', 'campaigns', 'about', 'contact', 'blog'];
export default function Navbar() {
  const [hidden, setHidden] = useState(false); const [open, setOpen] = useState(false);
  const { scrollY } = useScroll(); const { theme, toggleTheme, setPalette } = useStore(); const saved = useStore((s) => s.lookbook.length);
  useMotionValueEvent(scrollY, 'change', (y) => setHidden(y > (scrollY.getPrevious() ?? 0) && y > 120));
  return (<>
    <motion.nav aria-label="Main" animate={{ y: hidden && !open ? -100 : 0 }} transition={{ duration: .35 }} className="fixed top-6 left-1/2 -translate-x-1/2 z-[100]">
      <div className="glass rounded-full px-6 py-3 flex items-center gap-6">
        <Link to="/" className="label text-gold lg:hidden">CD</Link>
        <ul className="hidden lg:flex gap-6">{links.map((l) => (
          <li key={l}><NavLink to={`/${l}`} className="label relative py-1 text-cream/80 hover:text-cream">{({ isActive }) => (<>{l}{isActive && <motion.span layoutId="nav-underline" className="absolute left-0 right-0 -bottom-0.5 h-px bg-gold" />}</>)}</NavLink></li>))}</ul>
        <button onClick={() => setPalette(true)} className="label text-gold" aria-label="Search (Ctrl or Cmd K)" title="Search ⌘K">⌕</button>
        <Link to="/lookbook" className="label text-gold relative" aria-label={`Lookbook, ${saved} saved`} title="Lookbook">♡{saved > 0 && <span className="absolute -top-2 -right-3 text-[.55rem] bg-gold text-ink rounded-full w-4 h-4 grid place-items-center">{saved}</span>}</Link>
        <button onClick={toggleTheme} className="label text-gold" aria-label="Toggle theme">{theme === 'dark' ? '☾' : '☀'}</button>
        <Link to="/contact" aria-label="Contact" className="w-7 h-7 hidden lg:grid place-items-center rounded-full border border-gold text-gold">+</Link>
        <button className="lg:hidden text-gold label" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
      </div>
    </motion.nav>
    <AnimatePresence>{open && (
      <motion.div initial={{ clipPath: 'circle(0% at 50% 0)' }} animate={{ clipPath: 'circle(150% at 50% 0)' }} exit={{ clipPath: 'circle(0% at 50% 0)' }} className="fixed inset-0 z-[95] bg-ink grid place-items-center">
        <ul className="text-center space-y-5">{links.map((l, i) => (<motion.li key={l} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: .15 + i * .06 } }}>
          <Link to={`/${l}`} onClick={() => setOpen(false)} className="font-display text-5xl text-cream capitalize">{l}</Link></motion.li>))}</ul>
      </motion.div>)}</AnimatePresence>
  </>);
}
