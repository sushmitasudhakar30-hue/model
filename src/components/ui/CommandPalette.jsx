import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
import projects from '../../data/projects.json';
import posts from '../../data/posts.json';
import { sized } from '../../utils/photos.js';
const pages = [['Home', '/'], ['Portfolio', '/portfolio'], ['Fashion', '/fashion'], ['Editorials', '/editorials'], ['Campaigns', '/campaigns'], ['About', '/about'], ['Contact', '/contact'], ['Blog', '/blog'], ['Lookbook', '/lookbook'], ['Comp card', '/comp-card']];
// Cmd/Ctrl+K: jump to any page, project or post, or toggle the theme.
export default function CommandPalette() {
  const { paletteOpen: open, setPalette, toggleTheme, theme } = useStore();
  const [q, setQ] = useState(''); const [a, setA] = useState(0); const nav = useNavigate(); const input = useRef(null);
  useEffect(() => {
    const k = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); } if (e.key === 'Escape') setPalette(false); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [setPalette]);
  useEffect(() => { if (open) { setQ(''); setA(0); setTimeout(() => input.current?.focus(), 50); } }, [open]);
  const items = useMemo(() => [
    ...pages.map(([t, to]) => ({ t, to, g: 'Pages' })),
    ...projects.map((p) => ({ t: p.title, s: p.subtitle, to: `/project/${p.slug}`, g: 'Projects', img: sized(p.cover, 120) })),
    ...posts.map((p) => ({ t: p.title, s: p.tag, to: `/blog/${p.slug}`, g: 'Journal' })),
    { t: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, run: toggleTheme, g: 'Actions' },
  ].filter((x) => `${x.t} ${x.s || ''} ${x.g}`.toLowerCase().includes(q.toLowerCase())).slice(0, 9), [q, theme, toggleTheme]);
  const pick = (x) => { setPalette(false); x.run ? x.run() : nav(x.to); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setA((v) => (v + 1) % Math.max(items.length, 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setA((v) => (v - 1 + items.length) % Math.max(items.length, 1)); }
    if (e.key === 'Enter' && items[a]) pick(items[a]);
  };
  return (<AnimatePresence>{open && (
    <motion.div className="fixed inset-0 z-[220] bg-black/70 backdrop-blur-sm grid place-items-start justify-center pt-[16vh] px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPalette(false)}>
      <motion.div role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => e.stopPropagation()} initial={{ y: -16, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -16, opacity: 0 }} className="glass w-full max-w-xl rounded-2xl overflow-hidden">
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setA(0); }} onKeyDown={key} placeholder="Search pages, projects, posts…" aria-label="Search" className="w-full bg-transparent px-6 py-5 text-cream outline-none border-b border-gold/30" />
        <ul role="listbox" className="max-h-[50vh] overflow-auto py-2">
          {items.length === 0 && <li className="px-6 py-6 text-cream/60">No results for “{q}”.</li>}
          {items.map((x, i) => (<li key={x.g + x.t} role="option" aria-selected={i === a}>
            <button onMouseEnter={() => setA(i)} onClick={() => pick(x)} className={`w-full flex items-center gap-4 px-6 py-3 text-left ${i === a ? 'bg-gold/15' : ''}`}>
              {x.img ? <img src={x.img} alt="" className="w-8 h-10 object-cover rounded" /> : <span className="w-8" />}
              <span className="flex-1 text-cream">{x.t}{x.s && <span className="label text-cream/50 ml-3">{x.s}</span>}</span><span className="label text-gold text-[.6rem]">{x.g}</span></button></li>))}
        </ul>
        <p className="label text-cream/40 text-[.6rem] px-6 py-3 border-t border-gold/20">↑↓ navigate · ↵ open · esc close</p>
      </motion.div></motion.div>)}</AnimatePresence>);
}
