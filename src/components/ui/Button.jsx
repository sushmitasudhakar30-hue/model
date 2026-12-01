import { Link } from 'react-router-dom';
const base = 'label inline-flex items-center justify-center rounded-full px-8 py-3 border border-gold text-gold transition hover:bg-gold hover:text-ink';
export default function Button({ to, onClick, children, className = '', ...p }) {
  return to ? <Link to={to} className={`${base} ${className}`} {...p}>{children}</Link> : <button onClick={onClick} className={`${base} ${className}`} {...p}>{children}</button>;
}
