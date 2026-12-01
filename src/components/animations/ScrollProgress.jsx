import { motion, useScroll, useSpring } from 'framer-motion';
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll(); const s = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-[130]" style={{ scaleX: s }} />;
}
