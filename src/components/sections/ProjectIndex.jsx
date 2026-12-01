import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import projects from '../../data/projects.json';
import { sized } from '../../utils/photos.js';
// Editorial index: hover a title and a portrait follows the cursor. On touch devices it's a simple list.
export default function ProjectIndex() {
  const [hover, setHover] = useState(null); const box = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 }), y = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const move = (e) => { const r = box.current.getBoundingClientRect(); x.set(e.clientX - r.left + 30); y.set(e.clientY - r.top - 120); };
  return (
    <section className="container py-32" aria-labelledby="idx">
      <p className="label text-gold mb-6">Selected work</p><h2 id="idx" className="sr-only">Project index</h2>
      <div ref={box} className="relative" onMouseMove={move} onMouseLeave={() => setHover(null)}>
        <ul>{projects.map((p, i) => (<li key={p.id} className="border-t border-gold/20 last:border-b">
          <Link to={`/project/${p.slug}`} onMouseEnter={() => setHover(p)} onFocus={() => setHover(p)} onBlur={() => setHover(null)} className="group flex items-baseline justify-between gap-6 py-6 md:py-8">
            <span className="label text-gold w-10">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex-1 font-display text-4xl md:text-7xl text-cream/70 group-hover:text-cream group-hover:translate-x-3 transition duration-500">{p.title}</span>
            <span className="label text-cream/50 hidden sm:block">{p.subtitle}</span></Link></li>))}</ul>
        <AnimatePresence>{hover && (<motion.div key="pv" style={{ x, y }} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .85 }} transition={{ duration: .25 }}
          className="pointer-events-none absolute top-0 left-0 w-56 h-72 rounded-2xl overflow-hidden border border-gold/40 shadow-2xl hidden md:block z-10" aria-hidden>
          <AnimatePresence mode="popLayout"><motion.img key={hover.id} src={sized(hover.cover, 500)} alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 w-full h-full object-cover" /></AnimatePresence></motion.div>)}</AnimatePresence>
      </div>
    </section>);
}
