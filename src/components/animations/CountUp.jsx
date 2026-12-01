import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
export default function CountUp({ to, suffix = '' }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0);
  useEffect(() => { if (!inView) return; let s; const f = (t) => { s ??= t; const p = Math.min((t - s) / 1800, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}
