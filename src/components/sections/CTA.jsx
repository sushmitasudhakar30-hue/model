import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import useMagnetic from '../../hooks/useMagnetic.js';
export default function CTA() {
  const m = useMagnetic();
  return (<section className="container py-40 text-center"><h2 className="text-6xl md:text-9xl text-cream mb-12">LET'S WORK TOGETHER</h2>
    <motion.div ref={m.ref} style={m.style} onMouseMove={m.onMouseMove} onMouseLeave={m.onMouseLeave} className="inline-block"><Link to="/contact" className="label inline-block rounded-full border border-gold text-gold px-12 py-5 hover:bg-gold hover:text-ink transition">Get in touch</Link></motion.div></section>);
}
