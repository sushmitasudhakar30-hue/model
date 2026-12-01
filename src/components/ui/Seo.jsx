import { Helmet } from 'react-helmet-async';
const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Chloe Davis', jobTitle: 'Fashion model', height: '178 cm' };
export default function Seo({ title, description = 'Chloe Davis: fashion model portfolio.', image }) {
  const t = title ? `${title} | Chloe Davis` : 'Chloe Davis | Model';
  return (<Helmet><title>{t}</title><meta name="description" content={description} /><meta property="og:title" content={t} /><meta property="og:description" content={description} />
    <meta name="twitter:card" content="summary_large_image" />{image && <meta property="og:image" content={image} />}{!title && <script type="application/ld+json">{JSON.stringify(person)}</script>}</Helmet>);
}
