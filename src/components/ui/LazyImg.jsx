import { useState } from 'react';
import { srcSet, fallback } from '../../utils/photos.js';
// Blur-up lazy image with responsive srcset and a graceful fallback if the CDN is unreachable.
export default function LazyImg({ src, alt = '', className = '', sizes = '(min-width:768px) 33vw, 50vw', ...p }) {
  const [ok, setOk] = useState(false); const [bad, setBad] = useState(false);
  const s = bad ? fallback(src) : src;
  return <img src={s} srcSet={bad ? undefined : srcSet(src)} sizes={sizes} alt={alt} loading="lazy" decoding="async" onLoad={() => setOk(true)} onError={() => setBad(true)}
    className={`transition duration-700 bg-gold/10 ${ok ? 'blur-0 opacity-100' : 'blur-xl opacity-60'} ${className}`} {...p} />;
}
