import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { sendContact } from '../services/api.js';
import { useStore } from '../store/useStore.js';
import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
const schema = z.object({
  name: z.string().min(2, 'Enter your name'), email: z.string().email('Enter a valid email'),
  type: z.string().min(1, 'Pick a project type'), message: z.string().min(10, 'Write at least 10 characters'), budget: z.string().optional(),
});
const steps = [['name', 'email'], ['type'], ['message', 'budget']];
const field = 'w-full bg-transparent border-b border-gold/40 py-3 text-cream focus:border-gold outline-none';
export default function Contact() {
  const [step, setStep] = useState(0); const [done, setDone] = useState(false); const toast = useStore((s) => s.toast);
  const { register, handleSubmit, trigger, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { type: '', message: sessionStorage.getItem('enquiry') || '' } });
  const next = async () => (await trigger(steps[step])) && setStep(step + 1);
  const submit = async (data) => { try { await sendContact(data); setDone(true); toast('Message sent'); } catch { toast('Could not send. Try again.'); } };
  const Err = ({ n }) => errors[n] ? <p className="text-red-300 text-xs mt-1" role="alert">{errors[n].message}</p> : null;
  return (<div className="container pt-40 max-w-2xl min-h-screen"><Seo title="Contact" /><h1 className="text-6xl md:text-8xl text-cream mb-10">Contact</h1>
    {done ? (<motion.div initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-20"><motion.svg width="80" height="80" viewBox="0 0 52 52" className="mx-auto mb-6"><motion.circle cx="26" cy="26" r="24" fill="none" stroke="#c9a46a" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} /><motion.path d="M14 27l8 8 16-17" fill="none" stroke="#c9a46a" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: .5 }} /></motion.svg><p className="font-display text-4xl text-cream">Thank you. I will reply soon.</p></motion.div>) : (
      <form onSubmit={handleSubmit(submit)} noValidate>
        <div className="h-px bg-gold/20 mb-10"><motion.div className="h-px bg-gold" animate={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
        <p className="label text-gold mb-6">Step {step + 1} of 3</p>
        <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-8">
          {step === 0 && <><div><input className={field} placeholder="Your name" aria-label="Name" {...register('name')} /><Err n="name" /></div><div><input className={field} placeholder="Email address" aria-label="Email" {...register('email')} /><Err n="email" /></div></>}
          {step === 1 && <div><select className={field + ' bg-ink'} aria-label="Project type" {...register('type')}><option value="">Select project type</option><option>Editorial</option><option>Campaign</option><option>Runway</option><option>Other</option></select><Err n="type" /></div>}
          {step === 2 && <><div><textarea rows="4" className={field} placeholder="Tell me about the project" aria-label="Message" {...register('message')} /><Err n="message" /></div><input className={field} placeholder="Budget (optional)" aria-label="Budget" {...register('budget')} /></>}
        </motion.div></AnimatePresence>
        <div className="flex justify-between mt-12">{step > 0 ? <Button type="button" onClick={() => setStep(step - 1)}>Back</Button> : <span />}
          {step < 2 ? <Button type="button" onClick={next}>Next</Button> : <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending' : 'Send message'}</Button>}</div>
      </form>)}</div>);
}
