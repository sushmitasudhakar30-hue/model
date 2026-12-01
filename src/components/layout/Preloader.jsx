import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
export default function Preloader() {
  const finish = useStore((s) => s.finishPreload); const [p, setP] = useState(0);
  useEffect(() => { const t = setInterval(() => setP((v) => Math.min(v + 2, 100)), 40); return () => clearInterval(t); }, []);
  useEffect(() => { if (p === 100) { const t = setTimeout(finish, 700); return () => clearTimeout(t); } }, [p, finish]);
  return (
    <motion.div className="fixed inset-0 z-[300] bg-black grid place-items-center" exit={{ y: '-100%' }} transition={{ duration: .9, ease: [.77, 0, .18, 1] }}>
      <div className="text-center w-72">
        <h1 className="font-display text-4xl tracking-[.35em] text-cream mb-8" aria-label="Chloe Davis">{'CHLOE DAVIS'.split('').map((c, i) => (
          <motion.span key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .07 }}>{c === ' ' ? '\u00A0' : c}</motion.span>))}</h1>
        <div className="h-px bg-gold/20"><div className="h-px bg-gold" style={{ width: `${p}%` }} /></div>
        <p className="label text-gold mt-3">{p}%</p>
      </div>
    </motion.div>
  );
}
