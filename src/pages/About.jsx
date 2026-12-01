import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import { photo } from '../utils/photos.js';
const measures = [['Height', "5'10\" / 178 cm"], ['Bust', '33" / 84 cm'], ['Waist', '24" / 61 cm'], ['Hips', '35" / 89 cm'], ['Shoe', 'US 8.5'], ['Hair / Eyes', 'Brown / Hazel']];
const timeline = [['2017', 'Signed with first agency'], ['2019', 'First international editorial'], ['2021', 'Paris runway season'], ['2023', 'Global fragrance campaign'], ['2025', 'Magazine cover story']];
export default function About() {
  const tl = useRef(null); const { scrollYProgress } = useScroll({ target: tl, offset: ['start 70%', 'end 60%'] });
  return (<div className="container pt-40"><Seo title="About" />
    <div className="grid md:grid-cols-2 gap-12">
      <div className="md:sticky md:top-28 self-start"><img src={photo(16, 900, 1200)} alt="Chloe Davis" className="rounded-3xl w-full" width="800" height="1100" /></div>
      <div className="space-y-14"><h1 className="text-6xl md:text-8xl text-cream">About</h1>
        <p className="text-cream/80 leading-8 max-w-prose">Chloe Davis is a fashion model working across runway, editorial and commercial campaigns. Replace this text with your own story.</p>
        <div className="flex gap-4 flex-wrap"><Button to="/comp-card">View comp card</Button><Button to="/lookbook">My lookbook</Button></div>
        <table className="w-full label"><tbody>{measures.map(([k, v]) => (<tr key={k} className="border-b border-gold/20"><th className="text-left py-3 text-gold font-normal">{k}</th><td className="py-3 text-cream">{v}</td></tr>))}</tbody></table>
        <div ref={tl} className="relative pl-8 pb-20"><div className="absolute left-0 top-0 bottom-0 w-px bg-gold/20" /><motion.div style={{ scaleY: scrollYProgress }} className="absolute left-0 top-0 bottom-0 w-px bg-gold origin-top" />
          {timeline.map(([y, t]) => (<div key={y} className="mb-14"><p className="font-display text-4xl text-gold">{y}</p><p className="text-cream/80">{t}</p></div>))}</div>
      </div></div></div>);
}
