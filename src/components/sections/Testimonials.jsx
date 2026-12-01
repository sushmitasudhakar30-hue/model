import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
const items = [['She turns every frame into a film still.', 'Creative Director, Maison Oro'], ['Effortless, prepared and unforgettable on set.', 'Photographer, Vellum'], ['The most composed talent we have booked.', 'Editor, Lumière Magazine']];
export default function Testimonials() {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setInterval(() => setI((v) => (v + 1) % items.length), 5000); return () => clearInterval(t); }, [paused]);
  return (
    <section className="py-32 overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div className="flex cursor-grab" animate={{ x: `-${i * 100}%` }} transition={{ type: 'spring', stiffness: 70, damping: 20 }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.2}
        onDragEnd={(_, d) => d.offset.x < -60 ? setI((v) => Math.min(v + 1, items.length - 1)) : d.offset.x > 60 && setI((v) => Math.max(v - 1, 0))}>
        {items.map(([q, a]) => (<figure key={a} className="min-w-full px-8 text-center"><blockquote className="font-display text-3xl md:text-5xl max-w-3xl mx-auto text-cream">“{q}”</blockquote><figcaption className="label text-gold mt-6">{a}</figcaption></figure>))}
      </motion.div>
      <div className="flex justify-center gap-2 mt-10">{items.map((_, k) => <button key={k} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full ${k === i ? 'w-6 bg-gold' : 'w-1.5 bg-gold/40'}`} />)}</div>
    </section>);
}
