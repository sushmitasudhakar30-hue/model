import { useRef } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion';
// Infinite ticker; speed and direction follow scroll velocity.
export default function Marquee({ text = 'FASHION • EDITORIALS • CAMPAIGNS • RUNWAY • ' }) {
  const x = useMotionValue(0); const dir = useRef(1);
  const v = useSpring(useVelocity(useScroll().scrollY), { damping: 50, stiffness: 400 });
  const f = useTransform(v, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  useAnimationFrame((_, dt) => { const fv = f.get(); if (Math.abs(fv) > .05) dir.current = fv < 0 ? 1 : -1; let n = x.get() - dir.current * (0.05 + Math.abs(fv) * .05) * dt / 16 * 1; if (n < -25) n += 25; if (n > 0) n -= 25; x.set(n); });
  const t = useTransform(x, (p) => `${p}%`);
  return (<div className="overflow-hidden py-10 border-y border-gold/20" aria-hidden><motion.div style={{ x: t }} className="flex whitespace-nowrap w-[400%] font-display text-6xl md:text-8xl text-cream/90">
    {[0, 1, 2, 3].map((i) => <span key={i} className="w-1/4 shrink-0">{text.repeat(2)}</span>)}</motion.div></div>);
}
