import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
export default function Cursor() {
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 150, damping: 18 }), ry = useSpring(y, { stiffness: 150, damping: 18 });
  const touch = window.matchMedia('(hover: none)').matches;
  useEffect(() => {
    if (touch) return;
    const mv = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('[data-cursor="view"]')); };
    addEventListener('mousemove', mv); return () => removeEventListener('mousemove', mv);
  }, [touch, x, y]);
  if (touch) return null;
  return (<>
    <motion.div className="fixed z-[250] w-1.5 h-1.5 rounded-full bg-gold pointer-events-none -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }} />
    <motion.div className="fixed z-[250] rounded-full border border-gold pointer-events-none -translate-x-1/2 -translate-y-1/2 grid place-items-center label text-gold" animate={{ width: big ? 80 : 32, height: big ? 80 : 32 }} style={{ left: rx, top: ry, fontSize: '.55rem' }}>{big && 'View'}</motion.div>
  </>);
}
