import { Link } from 'react-router-dom';
import Container from '../ui/Container.jsx';
export default function Footer() {
  return (<footer className="border-t border-gold/20 mt-32 py-14"><Container className="flex flex-col md:flex-row justify-between items-center gap-6">
    <p className="font-display text-3xl text-cream">Chloe Davis</p>
    <div className="flex gap-6 label text-cream/70">{['Instagram', 'Twitter', 'Pinterest'].map((s) => <a key={s} href="#" className="hover:text-gold">{s}</a>)}<Link to="/lookbook" className="hover:text-gold">Lookbook</Link><Link to="/comp-card" className="hover:text-gold">Comp card</Link></div>
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="label text-gold">Back to top ↑</button>
  </Container><p className="label text-cream/30 text-center mt-10 text-[.6rem]">Photography via Unsplash · press ⌘K / Ctrl K to search</p></footer>);
}
