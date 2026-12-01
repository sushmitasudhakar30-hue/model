import Seo from '../components/ui/Seo.jsx';
import Hero from '../components/sections/Hero.jsx';
import Marquee from '../components/animations/Marquee.jsx';
import HorizontalGallery from '../components/sections/HorizontalGallery.jsx';
import BioReveal from '../components/sections/BioReveal.jsx';
import Stats from '../components/sections/Stats.jsx';
import Featured from '../components/sections/Featured.jsx';
import Brands from '../components/sections/Brands.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import ProjectIndex from '../components/sections/ProjectIndex.jsx';
import CTA from '../components/sections/CTA.jsx';
export default function Home() {
  return (<><Seo /><Hero /><Marquee /><HorizontalGallery /><BioReveal /><Stats /><Featured /><ProjectIndex /><Brands /><Testimonials /><CTA /></>);
}
