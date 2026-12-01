import { create } from 'zustand';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const useStore = create((set, get) => ({
  preloaded: sessionStorage.getItem('preloaded') === '1',
  finishPreload: () => { sessionStorage.setItem('preloaded', '1'); set({ preloaded: true }); },
  theme: localStorage.getItem('theme') || 'dark',
  toggleTheme: () => set((s) => { const t = s.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', t); return { theme: t }; }),
  toasts: [],
  toast: (msg) => { const id = Date.now() + Math.random(); set((s) => ({ toasts: [...s.toasts, { id, msg }] })); setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3500); },
  // Command palette
  paletteOpen: false,
  setPalette: (v) => set({ paletteOpen: typeof v === 'function' ? v(get().paletteOpen) : v }),
  // Lookbook: shortlisted images ({ src, title, slug }) persisted locally
  lookbook: load('lookbook', []),
  toggleLook: (item) => set((s) => {
    const has = s.lookbook.some((x) => x.src === item.src);
    const lookbook = has ? s.lookbook.filter((x) => x.src !== item.src) : [...s.lookbook, item];
    try { localStorage.setItem('lookbook', JSON.stringify(lookbook)); } catch {}
    return { lookbook };
  }),
  clearLook: () => { try { localStorage.removeItem('lookbook'); } catch {} set({ lookbook: [] }); },
}));
