import CountUp from '../animations/CountUp.jsx';
const stats = [['Campaigns', 48], ['Covers', 17], ['Years', 9], ['Brands', 32]];
export default function Stats() {
  return (<section className="container grid grid-cols-2 md:grid-cols-4 gap-10 py-24 text-center">{stats.map(([l, n]) => (
    <div key={l}><p className="font-display text-6xl text-gold"><CountUp to={n} suffix="+" /></p><p className="label text-cream/70 mt-2">{l}</p></div>))}</section>);
}
