import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
export default function Toasts() {
  const toasts = useStore((s) => s.toasts);
  return (<div className="fixed bottom-6 right-6 z-[120] space-y-2" role="status" aria-live="polite"><AnimatePresence>{toasts.map((t) => (
    <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass label px-5 py-3 rounded-full text-cream">{t.msg}</motion.div>))}</AnimatePresence></div>);
}
