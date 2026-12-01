import { useEffect, useRef } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery.js';
// Gold sparkle canvas. Desktop only, skipped for reduced motion.
export default function Particles({ count = 45 }) {
  const ref = useRef(null);
  const desktop = useMediaQuery('(min-width: 1024px)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const on = desktop && !reduce;
  useEffect(() => {
    if (!on) return;
    const c = ref.current, ctx = c.getContext('2d'); let raf;
    const fit = () => { c.width = innerWidth; c.height = innerHeight; }; fit(); addEventListener('resize', fit);
    const ps = Array.from({ length: count }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.6 + .4, v: Math.random() * .3 + .1, a: Math.random() * 6 }));
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.y -= p.v; p.a += .02; if (p.y < 0) p.y = c.height; ctx.globalAlpha = (Math.sin(p.a) + 1) / 2 * .7; ctx.fillStyle = '#c9a46a'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); });
      raf = requestAnimationFrame(draw);
    }; draw();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit); };
  }, [on, count]);
  return on ? <canvas ref={ref} className="fixed inset-0 pointer-events-none z-[5]" aria-hidden /> : null;
}
