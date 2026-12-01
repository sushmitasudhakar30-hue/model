import { useRef } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion';
// Infinite ticker; speed and direction follow scroll velocity.
export default function Marquee({ text = 'FASHION • EDITORIALS • CAMPAIGNS • RUNWAY • ' }) {
  const x = useMotionValue(0); const dir = useRef(1);
  const v = useSpring(useVelocity(useScroll().scrollY), { damping: 50, stiffness: 400 });
  const f = useTransform(v, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  useAnimationFrame((_, dt) => { const fv = f.get(); if (Math.abs(fv) > .05) dir.current = fv < 0 ? 1 : -1; let n = x.get() - dir.current * (0.02 + Math.abs(fv) * .03) * dt / 16 * 1; if (n < -50) n += 50; if (n > 0) n -= 50; x.set(n); });
  const t = useTransform(x, (p) => `${p}%`);
  return (<div className="overflow-hidden py-10 border-y border-gold/20" aria-hidden><motion.div style={{ x: t }} className="flex w-max whitespace-nowrap font-display text-6xl md:text-8xl text-cream/90">
    {[0, 1].map((i) => <span key={i} className="shrink-0">{text}</span>)}</motion.div></div>);
}