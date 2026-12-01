import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const bio = 'Chloe Davis is an international fashion model whose work moves between the runway, print editorials and global campaigns. Calm on set, precise in front of the lens, she brings a cinematic stillness to every frame.';
export default function BioReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const words = ref.current.querySelectorAll('span');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.set(words, { color: '#c9a46a' }); return; }
    const t = gsap.fromTo(words, { color: 'rgba(243,236,228,.2)' }, { color: '#c9a46a', stagger: .1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 40%', scrub: true } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return (<section className="container py-40 max-w-4xl"><p ref={ref} className="font-display text-3xl md:text-5xl leading-snug">{bio.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p></section>);
}
