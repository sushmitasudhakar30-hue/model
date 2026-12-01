import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getProjectBySlug } from '../services/api.js';
import Seo from '../components/ui/Seo.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import { sized, srcSet } from '../utils/photos.js';
export default function ProjectDetail() {
  const { slug } = useParams(); const [d, setD] = useState(null); const [err, setErr] = useState(null); const [lb, setLb] = useState(null); const hero = useRef(null);
  useEffect(() => { setD(null); setErr(null); getProjectBySlug(slug).then(setD).catch((e) => setErr(e.message)); }, [slug]);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] }); const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  if (err) return <div className="container pt-48 text-center"><h1 className="text-5xl text-cream">{err}</h1><Link to="/portfolio" className="label text-gold">Back to portfolio</Link></div>;
  if (!d) return <div className="container pt-40"><Skeleton className="h-[60vh]" /></div>;
  const { project: p, prev, next } = d;
  return (<article><Seo title={p.title} image={p.cover} />
    <div ref={hero} className="relative h-screen overflow-hidden"><motion.img style={{ y }} src={sized(p.images[0], 2000)} alt={p.title} className="absolute inset-0 w-full h-[120%] object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute bottom-16 left-8 md:left-20"><p className="label text-gold">{p.subtitle}</p><h1 className="text-7xl md:text-9xl text-cream">{p.title}</h1></div></div>
    <div className="container py-24 space-y-24">{p.images.slice(1).map((src, k) => (
      <motion.img key={src} src={src} srcSet={srcSet(src)} sizes="(min-width:768px) 672px, 100vw" alt={`${p.title}, image ${k + 2}`} loading="lazy" width="900" height="1200" onClick={() => setLb(k + 1)} data-cursor="view" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .9 }} className={`rounded-2xl max-w-2xl w-full ${k % 2 ? 'ml-auto' : ''}`} />))}</div>
    <nav className="container grid grid-cols-2 border-t border-gold/20 pt-10" aria-label="Projects"><Link to={`/project/${prev.slug}`} className="text-cream"><p className="label text-gold">‹ Previous</p><span className="font-display text-3xl">{prev.title}</span></Link>
      <Link to={`/project/${next.slug}`} className="text-cream text-right"><p className="label text-gold">Next ›</p><span className="font-display text-3xl">{next.title}</span></Link></nav>
    {lb !== null && <Lightbox images={p.images} meta={p.images.map(() => ({ title: p.title, slug: p.slug }))} index={lb} onChange={setLb} onClose={() => setLb(null)} />}</article>);
}
