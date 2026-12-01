import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import projects from '../../data/projects.json';
import { sized } from '../../utils/photos.js';
// Sticky full-screen sections: each stacks over the last with a clip-path reveal.
export default function Featured() {
  return (<section>{projects.filter((p) => p.category === 'campaigns').slice(0, 3).map((p, i) => (
    // The in-view observer sits on the un-clipped wrapper (Chrome treats a fully clip-path'd element as invisible, so it would never fire).
    <motion.div key={p.id} className="sticky top-0 h-screen overflow-hidden" style={{ zIndex: i }} initial="hidden" whileInView="shown" viewport={{ once: true, amount: .2 }}>
      <motion.div className="absolute inset-0" variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)' } }} transition={{ duration: 1.1, ease: [.77, 0, .18, 1] }}>
        <img src={sized(p.images[2], 1800)} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
        <Link to={`/project/${p.slug}`} data-cursor="view" className="absolute bottom-16 left-8 md:left-20"><p className="label text-gold">Featured campaign</p><h2 className="text-6xl md:text-8xl text-cream">{p.title}</h2></Link>
      </motion.div></motion.div>))}</section>);
}