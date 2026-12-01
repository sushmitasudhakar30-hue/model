import { useStore } from '../../store/useStore.js';
// Heart toggle that adds/removes an image from the visitor's lookbook.
export default function LookButton({ item, className = '' }) {
  const on = useStore((s) => s.lookbook.some((x) => x.src === item.src));
  const toggle = useStore((s) => s.toggleLook); const toast = useStore((s) => s.toast);
  return (<button type="button" aria-pressed={on} aria-label={on ? 'Remove from lookbook' : 'Save to lookbook'}
    onClick={(e) => { e.stopPropagation(); toggle(item); toast(on ? 'Removed from lookbook' : 'Saved to lookbook'); }}
    className={`w-9 h-9 grid place-items-center rounded-full glass text-gold transition hover:scale-110 ${className}`}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill={on ? '#c9a46a' : 'none'} stroke="#c9a46a" strokeWidth="1.6"><path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11z" /></svg>
  </button>);
}
