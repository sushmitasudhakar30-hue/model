// Curated Unsplash pool (free under the Unsplash License). All URLs go through one helper
// so sizes/quality are controlled in one place.
export const POOL = [
  'photo-1574015974293-817f0ebebb74', 'photo-1760320483828-38877a11549b', 'photo-1562151270-c7d22ceb586a',
  'photo-1662532577856-e8ee8b138a8b', 'photo-1779675258719-83281262612e', 'photo-1553544260-f87e671974ee',
  'flagged/photo-1570733117311-d990c3816c47', 'photo-1766193232481-949baaf0e0a3', 'photo-1580478491436-fd6a937acc9e',
  'photo-1779912217721-a3cc453ae9d6', 'photo-1768001151324-42ae92c70b69', 'photo-1515886657613-9f3515b0c78f',
  'photo-1779406970957-71df0abe57f8', 'photo-1524504388940-b1c1722653e1', 'photo-1764264829693-7418f9bd02a0',
  'photo-1529139574466-a303027c1d8b', 'photo-1770576568718-6747e3d85de8', 'photo-1529626455594-4ff0802cfb7e',
  'photo-1759401874731-1f5eab7acf8f', 'photo-1601762603339-fd61e28b698a', 'photo-1571513722275-4b41940f54b8',
  'photo-1562572159-4efc207f5aff', 'photo-1571513800374-df1bbe650e56',
];
export const photo = (i, w = 900, h, v = 0) =>
  `https://images.unsplash.com/${POOL[((i % POOL.length) + POOL.length) % POOL.length]}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}${v ? `&v=${v}` : ''}`;
// Re-size any image URL produced by photo() (or picsum) without touching the data files.
export const sized = (url, w) => (url.includes('unsplash.com') ? url.replace(/([?&])w=\d+/, `$1w=${w}`).replace(/&h=\d+/, '') : url);
export const srcSet = (url, ws = [400, 700, 1000, 1600]) => url.includes('unsplash.com') ? ws.map((w) => `${sized(url, w)} ${w}w`).join(', ') : undefined;
// If Unsplash is blocked/offline, fall back to a deterministic placeholder instead of a broken image.
export const fallback = (url) => `https://picsum.photos/seed/${encodeURIComponent(url.split('?')[0].slice(-12))}/900/1200`;
