const brands = ['MAISON ORO', 'LUMIÈRE', 'VELLUM', 'ATELIER NOIR', 'SOLENNE', 'HALCYON'];
export default function Brands() {
  return (<section className="container py-24 grid grid-cols-2 md:grid-cols-6 gap-8 text-center">{brands.map((b) => (
    <p key={b} className="font-display text-2xl tracking-widest text-cream/40 grayscale hover:text-gold transition">{b}</p>))}</section>);
}
