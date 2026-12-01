import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { sized } from '../../utils/photos.js';
// Vertical glass card with 3D tilt on hover.
export default function ProjectCard({ project, className = '', depth = 0 }) {
  const mx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 }), my = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const rY = useTransform(mx, [-.5, .5], [-12, 12]), rX = useTransform(my, [-.5, .5], [12, -12]);
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); };
  const leave = () => { mx.set(0); my.set(0); };
  return (
    <motion.div key={project.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: depth }} exit={{ opacity: 0, y: -40 }} transition={{ duration: .6 }} style={{ perspective: 900 }} className={className}>
      <motion.div onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rX, rotateY: rY }} className="glass rounded-2xl p-3" data-cursor="view">
        <Link to={`/project/${project.slug}`}>
          <p className="label text-gold mb-2 text-[.6rem]">Projects</p>
          <div className="grid grid-cols-2 gap-2"><img src={sized(project.images[0], 400)} alt="" className="rounded-lg aspect-[3/4] object-cover" /><img src={sized(project.images[1], 400)} alt="" className="rounded-lg aspect-[3/4] object-cover" /></div>
          <h3 className="text-2xl mt-3 text-cream">{project.title}</h3><p className="label text-cream/60 text-[.6rem]">{project.subtitle}</p>
        </Link>
      </motion.div>
    </motion.div>
  );
}
