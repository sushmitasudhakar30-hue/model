import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { photo } from '../../utils/photos.js';
const imgs = Array.from({ length: 8 }, (_, i) => photo(i * 3 + 2, 800, 1100, 500 + i));
// Pinned section: vertical scroll moves the row sideways, images parallax inside their frames.
export default function HorizontalGallery() {
  const root = useRef(null), track = useRef(null); const [n, setN] = useState(1);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const dist = () => track.current.scrollWidth - innerWidth;
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root.current, pin: true, scrub: 1, end: () => '+=' + dist(), invalidateOnRefresh: true,
        onUpdate: (s) => setN(Math.min(8, Math.floor(s.progress * 8) + 1)) } });
      gsap.utils.toArray('.hg-img').forEach((el) => gsap.to(el, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: ScrollTrigger.getAll()[0]?.animation, scrub: true } }));
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="h-screen overflow-hidden relative">
      <p className="label text-gold absolute top-10 right-10 z-10">{String(n).padStart(2, '0')} / 08</p>
      <div ref={track} className="flex gap-8 h-full items-center px-[10vw] w-max">
        {imgs.map((s, i) => (<div key={i} className="w-[70vw] md:w-[28vw] h-[70vh] overflow-hidden rounded-2xl border border-gold/30 shrink-0" data-cursor="view">
          <img className="hg-img w-[125%] max-w-none h-full object-cover" src={s} alt={`Gallery ${i + 1}`} loading="lazy" width="700" height="1000" decoding="async" /></div>))}
      </div>
    </section>
  );
}
