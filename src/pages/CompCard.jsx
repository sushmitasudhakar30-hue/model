import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import { photo } from '../utils/photos.js';
const stats = [['Height', "5'10\" / 178 cm"], ['Bust', '33" / 84 cm'], ['Waist', '24" / 61 cm'], ['Hips', '35" / 89 cm'], ['Shoe', 'US 8.5'], ['Hair', 'Brown'], ['Eyes', 'Hazel']];
// Industry-standard comp card. "Print / Save as PDF" uses the browser's print dialog; @media print in index.css hides the site chrome.
export default function CompCard() {
  return (<div className="container pt-36 pb-10 max-w-5xl"><Seo title="Comp card" description="Chloe Davis comp card: measurements and selected images." />
    <div className="flex justify-between items-end mb-8 print:hidden"><h1 className="text-5xl md:text-7xl text-cream">Comp card</h1><Button onClick={() => window.print()}>Print / Save PDF</Button></div>
    <article id="comp" className="grid grid-cols-3 grid-rows-2 gap-2 aspect-[3/2] bg-ink p-2 rounded-2xl border border-gold/30 print:rounded-none print:border-0">
      <img src={photo(2, 900, 1300)} alt="Chloe Davis headshot" className="col-span-1 row-span-2 w-full h-full object-cover rounded-xl" />
      <img src={photo(8, 700, 900)} alt="Chloe Davis full length" className="w-full h-full object-cover rounded-xl" />
      <img src={photo(14, 700, 900)} alt="Chloe Davis editorial" className="w-full h-full object-cover rounded-xl" />
      <div className="flex flex-col justify-center p-4 md:p-6"><p className="font-display text-3xl md:text-5xl text-cream tracking-widest">CHLOE DAVIS</p><p className="label text-gold mt-2 mb-4">Fashion model</p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 label text-[.6rem] md:text-[.65rem]">{stats.map(([k, v]) => (<div key={k} className="contents"><dt className="text-gold">{k}</dt><dd className="text-cream">{v}</dd></div>))}</dl></div>
      <img src={photo(20, 700, 900)} alt="Chloe Davis campaign" className="w-full h-full object-cover rounded-xl" />
    </article>
    <p className="label text-cream/50 mt-6 print:hidden">Tip: in the print dialog, choose “Save as PDF” and enable background graphics.</p></div>);
}
