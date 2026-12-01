import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../services/api.js';
import Seo from '../components/ui/Seo.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import LazyImg from '../components/ui/LazyImg.jsx';
import { readTime } from '../utils/readTime.js';
export default function Blog() {
  const [posts, setPosts] = useState(null); const [q, setQ] = useState(''); const [tag, setTag] = useState('All');
  useEffect(() => { getPosts().then(setPosts); }, []);
  const tags = ['All', ...new Set((posts || []).map((p) => p.tag))];
  const list = (posts || []).filter((p) => (tag === 'All' || p.tag === tag) && p.title.toLowerCase().includes(q.toLowerCase()));
  return (<div className="container pt-40"><Seo title="Blog" /><h1 className="text-6xl md:text-8xl text-cream mb-10">Blog</h1>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts" aria-label="Search posts" className="w-full max-w-md bg-transparent border-b border-gold/40 py-2 text-cream outline-none mb-6" />
    <div className="flex gap-4 flex-wrap mb-12">{tags.map((t) => <button key={t} onClick={() => setTag(t)} className={`label ${tag === t ? 'text-gold' : 'text-cream/60'}`}>{t}</button>)}</div>
    <div className="grid md:grid-cols-2 gap-8">{!posts ? [0, 1].map((k) => <Skeleton key={k} className="h-72" />) : list.length ? list.map((p) => (
      <Link key={p.slug} to={`/blog/${p.slug}`} className="group block" data-cursor="view"><div className="overflow-hidden rounded-2xl"><LazyImg src={p.cover} alt="" sizes="(min-width:768px) 50vw, 100vw" width="800" height="500" className="group-hover:scale-105 duration-700 w-full aspect-[8/5] object-cover" /></div>
        <p className="label text-gold mt-4">{p.tag} · {readTime(p.body)} min read</p><h2 className="text-4xl text-cream">{p.title}</h2><p className="text-cream/60">{p.excerpt}</p></Link>)) : <p className="text-cream/60">No posts match. Clear the search or pick another tag.</p>}</div></div>);
}
