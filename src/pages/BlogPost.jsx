import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { getPostBySlug } from '../services/api.js';
import Seo from '../components/ui/Seo.jsx';
import { readTime } from '../utils/readTime.js';
import LazyImg from '../components/ui/LazyImg.jsx';
import { sized } from '../utils/photos.js';
export default function BlogPost() {
  const { slug } = useParams(); const [p, setP] = useState(null); const [err, setErr] = useState(null); const { scrollYProgress } = useScroll();
  useEffect(() => { getPostBySlug(slug).then(setP).catch((e) => setErr(e.message)); }, [slug]);
  if (err) return <div className="container pt-48 text-center"><h1 className="text-5xl text-cream">{err}</h1><Link to="/blog" className="label text-gold">Back to blog</Link></div>;
  if (!p) return <div className="container pt-48" />;
  return (<article className="container max-w-3xl pt-40"><Seo title={p.title} description={p.excerpt} image={p.cover} />
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-[2px] left-0 right-0 h-[2px] bg-gold/60 origin-left z-[130]" />
    <p className="label text-gold">{p.tag} · {readTime(p.body)} min read</p><h1 className="text-6xl text-cream my-4">{p.title}</h1>
    <LazyImg src={sized(p.cover, 1400)} alt="" sizes="768px" className="rounded-2xl my-8 w-full aspect-[8/5] object-cover" width="800" height="500" /><p className="text-cream/80 leading-8">{p.body}</p></article>);
}
