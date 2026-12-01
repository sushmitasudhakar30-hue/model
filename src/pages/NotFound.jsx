import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
export default function NotFound() {
  return (<div className="min-h-screen grid place-items-center text-center px-4"><Seo title="Page not found" /><div><p className="font-display text-[10rem] leading-none text-gold">404</p><h1 className="text-4xl text-cream mb-8">This page is off the runway.</h1><Button to="/">Back to home</Button></div></div>);
}
