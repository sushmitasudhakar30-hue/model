import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import projects from '../../data/projects.json';
import ProjectCard from './ProjectCard.jsx';
import { sized } from '../../utils/photos.js';
const feat = projects.slice(0, 6);
export default function Hero() {
  const [i, setI] = useState(0); const ref = useRef(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 }), my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const bg = [useTransform(mx, (v) => v * -12), useTransform(my, (v) => v * -8)];
  const model = [useTransform(mx, (v) => v * 20), useTransform(my, (v) => v * 12)];
  const fore = [useTransform(mx, (v) => v * 40), useTransform(my, (v) => v * 25)];
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, .85]), fade = useTransform(scrollYProgress, [0.3, 1], [1, 0]);
  const go = (d) => setI((v) => (v + d + feat.length) % feat.length);
  useEffect(() => { const t = setInterval(() => go(1), 7000); return () => clearInterval(t); }, []);
  const left = feat[i], right = feat[(i + 1) % feat.length];
  return (
    <section ref={ref} className="relative h-[140vh]">
      <motion.div style={{ scale, opacity: fade }} className="sticky top-0 h-screen overflow-hidden" onMouseMove={(e) => { mx.set(e.clientX / innerWidth - .5); my.set(e.clientY / innerHeight - .5); }}
        onPointerDown={(e) => (ref.current.sx = e.clientX)} onPointerUp={(e) => { const d = e.clientX - (ref.current.sx ?? e.clientX); if (Math.abs(d) > 70) go(d < 0 ? 1 : -1); }}>
        <motion.div style={{ x: bg[0], y: bg[1] }} className="absolute inset-[-5%] bg-[radial-gradient(circle_at_50%_40%,#3a2a1a,#0b0806_70%)]" />
        <motion.div style={{ x: model[0], y: model[1] }} className="absolute left-1/2 -translate-x-1/2 top-[6%] h-[88%] aspect-[3/4] rounded-3xl overflow-hidden opacity-90 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
          <AnimatePresence mode="sync"><motion.img key={left.id} src={sized(left.cover, 1100)} alt={`Chloe Davis, ${left.title}`} fetchPriority="high" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: 'easeOut' }} className="absolute inset-0 w-full h-full object-cover" /></AnimatePresence>
        </motion.div>
        <motion.div style={{ x: fore[0], y: fore[1] }} className="absolute inset-0 bg-[radial-gradient(circle_at_20%_90%,#c9a46a22,transparent_40%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="hidden md:block absolute left-[5%] top-[22%] w-60"><AnimatePresence mode="popLayout"><ProjectCard key={left.id} project={left} /></AnimatePresence></div>
        <div className="hidden md:block absolute right-[5%] top-[30%] w-48"><AnimatePresence mode="popLayout"><ProjectCard key={right.id} project={right} depth={20} /></AnimatePresence></div>
        <div className="absolute bottom-12 inset-x-0 text-center px-4">
          <h1 className="text-5xl md:text-8xl tracking-[.2em] text-cream">CHLOE DAVIS</h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={() => go(-1)} aria-label="Previous project" className="text-gold">‹</button>
            {feat.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Project ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-gold' : 'w-1.5 bg-gold/40'}`} />)}
            <button onClick={() => go(1)} aria-label="Next project" className="text-gold">›</button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
