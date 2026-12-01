import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import LazyImg from '../components/ui/LazyImg.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import LookButton from '../components/ui/LookButton.jsx';
import { useStore } from '../store/useStore.js';
// Visitors shortlist images (casting directors, stylists) and send them along with an enquiry.
export default function Lookbook() {
  const { lookbook, clearLook, toast } = useStore(); const nav = useNavigate(); const [lb, setLb] = useState(null);
  const titles = [...new Set(lookbook.map((x) => x.title))];
  const enquire = () => { sessionStorage.setItem('enquiry', `I'd like to discuss a booking. Shortlisted work: ${titles.join(', ')} (${lookbook.length} images).`); nav('/contact'); };
  const copy = async () => { try { await navigator.clipboard.writeText(`Chloe Davis lookbook:\n${lookbook.map((x) => x.src.split('?')[0]).join('\n')}`); toast('Links copied'); } catch { toast('Could not copy'); } };
  return (<div className="container pt-40 min-h-screen"><Seo title="Lookbook" description="Your saved images from Chloe Davis's portfolio." />
    <h1 className="text-6xl md:text-8xl text-cream mb-4">Lookbook</h1>
    <p className="text-cream/60 mb-10 max-w-prose">Tap the heart on any image to shortlist it. Your selection stays on this device.</p>
    {lookbook.length === 0 ? (<div className="py-20"><p className="font-display text-4xl text-cream mb-8">Nothing saved yet.</p><Button to="/portfolio">Browse portfolio</Button></div>) : (<>
      <div className="flex flex-wrap gap-4 mb-12"><Button onClick={enquire}>Enquire about {lookbook.length} image{lookbook.length > 1 && 's'}</Button><Button onClick={copy}>Copy links</Button><Button onClick={clearLook}>Clear all</Button></div>
      <div className="columns-2 md:columns-4 gap-4"><AnimatePresence>{lookbook.map((x, k) => (
        <motion.figure layout key={x.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: .9 }} className="mb-4 relative rounded-xl overflow-hidden group cursor-pointer" onClick={() => setLb(k)} data-cursor="view">
          <LazyImg src={x.src} alt={x.title} sizes="25vw" className="w-full" /><LookButton item={x} className="absolute top-3 right-3" />
          <Link to={`/project/${x.slug}`} onClick={(e) => e.stopPropagation()} className="absolute bottom-3 left-3 label text-cream opacity-0 group-hover:opacity-100 transition">{x.title}</Link></motion.figure>))}</AnimatePresence></div></>)}
    {lb !== null && lookbook[lb] && <Lightbox images={lookbook.map((x) => x.src)} meta={lookbook} index={lb} onChange={setLb} onClose={() => setLb(null)} />}
  </div>);
}
