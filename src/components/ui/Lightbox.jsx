import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
import { sized } from '../../utils/photos.js';
import LookButton from './LookButton.jsx';
// Full-screen viewer: keyboard/swipe nav, zoom, slideshow, thumbnail strip, neighbour preloading, focus trap.
// `images` = array of urls; optional `meta[i]` = { title, slug } used for the lookbook button + caption.
export default function Lightbox({ images, index, onClose, onChange, meta = [] }) {
  const [zoom, setZoom] = useState(false); const [play, setPlay] = useState(false);
  const toast = useStore((s) => s.toast); const root = useRef(null); const strip = useRef(null);
  const n = images.length;
  const go = (d) => { setZoom(false); onChange((index + d + n) % n); };
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1);
      if (e.key === ' ') { e.preventDefault(); setPlay((p) => !p); } if (e.key.toLowerCase() === 'z') setZoom((z) => !z);
      if (e.key === 'Tab') { const f = root.current.querySelectorAll('button'); const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
    };
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    const prev = document.activeElement; root.current.querySelector('button')?.focus();
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.(); };
  });
  useEffect(() => { if (!play) return; const t = setInterval(() => go(1), 3500); return () => clearInterval(t); }, [play, index]);
  useEffect(() => { [1, -1].forEach((d) => { const im = new Image(); im.src = sized(images[(index + d + n) % n], 1800); }); strip.current?.children[index]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }, [index]);
  const share = async () => { const url = images[index]; try { if (navigator.share) await navigator.share({ url }); else { await navigator.clipboard.writeText(url); toast('Link copied'); } } catch {} };
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.());
  const m = meta[index];
  return (
    <div ref={root} className="fixed inset-0 z-[210] bg-black/95 grid place-items-center" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="absolute top-5 right-6 flex gap-5 label text-gold z-10 items-center">
        <button onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Slideshow'}</button><button onClick={() => setZoom(!zoom)}>{zoom ? 'Zoom out' : 'Zoom'}</button>
        <button onClick={full}>Fullscreen</button><button onClick={share}>Share</button><button onClick={onClose}>Close</button>
      </div>
      <button className="absolute left-5 text-gold text-4xl z-10" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button className="absolute right-5 text-gold text-4xl z-10" onClick={() => go(1)} aria-label="Next">›</button>
      <AnimatePresence mode="wait">
        <motion.img key={index} src={sized(images[index], 1800)} alt={m?.title || `Image ${index + 1}`} drag={zoom ? true : 'x'} dragSnapToOrigin
          onDragEnd={(_, i) => { if (!zoom && Math.abs(i.offset.x) > 80) go(i.offset.x < 0 ? 1 : -1); }}
          initial={{ opacity: 0 }} animate={{ opacity: 1, scale: zoom ? 1.8 : 1 }} exit={{ opacity: 0 }} className="max-h-[72vh] md:max-h-[78vh] max-w-[90vw] object-contain cursor-grab" />
      </AnimatePresence>
      {m && <div className="absolute bottom-24 left-6 md:left-12"><p className="label text-gold">{m.title}</p><LookButton item={{ src: images[index], ...m }} className="mt-3" /></div>}
      <div ref={strip} className="absolute bottom-4 inset-x-0 flex gap-2 overflow-x-auto px-6 justify-start md:justify-center" aria-label="Thumbnails">
        {images.map((s, k) => (<button key={s} onClick={() => { setZoom(false); onChange(k); }} aria-label={`Image ${k + 1}`} aria-current={k === index}
          className={`shrink-0 w-12 h-16 rounded-md overflow-hidden border transition ${k === index ? 'border-gold opacity-100' : 'border-transparent opacity-40 hover:opacity-80'}`}><img src={sized(s, 120)} alt="" className="w-full h-full object-cover" loading="lazy" /></button>))}
      </div>
      <p className="absolute top-6 left-6 label text-cream/60">{index + 1} / {n}</p>
    </div>
  );
}
