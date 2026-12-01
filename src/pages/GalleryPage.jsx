import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/api.js';
import Seo from '../components/ui/Seo.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import LazyImg from '../components/ui/LazyImg.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import LookButton from '../components/ui/LookButton.jsx';
const tabs = ['all', 'fashion', 'editorials', 'campaigns'];
// Reusable page for Portfolio / Fashion / Editorials / Campaigns.
export default function GalleryPage({ title, category }) {
  const [tab, setTab] = useState(category); const [items, setItems] = useState(null); const [err, setErr] = useState(null);
  const [shown, setShown] = useState(6); const [lb, setLb] = useState(null); const end = useRef(null);
  useEffect(() => { setItems(null); setShown(6); setErr(null); getProjects(tab).then(setItems).catch((e) => setErr(e.message)); }, [tab]);
  useEffect(() => { setTab(category); }, [category]);
  useEffect(() => { const o = new IntersectionObserver(([e]) => e.isIntersecting && setShown((s) => s + 6)); end.current && o.observe(end.current); return () => o.disconnect(); }, [items]);
  const imgs = (items || []).flatMap((p) => p.images.map((src) => ({ src, p })));
  return (
    <div className="container pt-40">
      <Seo title={title} /><h1 className="text-6xl md:text-8xl text-cream mb-10">{title}</h1>
      {category === 'all' && (<div className="flex gap-6 mb-12 flex-wrap" role="tablist">{tabs.map((t) => (
        <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className="label relative pb-1 text-cream/80">{t}{tab === t && <motion.span layoutId="tab-ul" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}</button>))}</div>)}
      {err && <p className="text-gold">Could not load projects: {err}. Refresh to try again.</p>}
      {!items && !err && <div className="columns-2 md:columns-3 gap-4">{[0, 1, 2, 3, 4, 5].map((k) => <Skeleton key={k} className={`mb-4 ${k % 2 ? 'h-80' : 'h-[28rem]'}`} />)}</div>}
      {items && (<motion.div layout className="columns-2 md:columns-3 gap-4">{imgs.slice(0, shown).map(({ src, p }, k) => (
        <motion.figure layout key={src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 overflow-hidden rounded-xl group relative cursor-pointer" data-cursor="view" tabIndex={0} role="button" aria-label={`Open ${p.title}`} onKeyDown={(e) => e.key === 'Enter' && setLb(k)} onClick={() => setLb(k)}>
          <LazyImg src={src} alt={p.title} width="900" height="1200" className="w-full group-hover:scale-105 duration-700" />
          <figcaption className="absolute bottom-3 left-3 label text-cream opacity-0 group-hover:opacity-100 transition">{p.title}</figcaption>
          <LookButton item={{ src, title: p.title, slug: p.slug }} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100" />
        </motion.figure>))}</motion.div>)}
      <div ref={end} className="h-10" />
      {items && shown < imgs.length && <p className="label text-gold text-center">Loading more</p>}
      {items && <p className="label text-center text-cream/50 mt-6">Open a full story: {items.slice(0, 3).map((p) => <Link key={p.id} to={`/project/${p.slug}`} className="text-gold mx-2">{p.title}</Link>)}</p>}
      {lb !== null && <Lightbox images={imgs.map((x) => x.src)} meta={imgs.map((x) => ({ title: x.p.title, slug: x.p.slug }))} index={lb} onChange={setLb} onClose={() => setLb(null)} />}
    </div>);
}
