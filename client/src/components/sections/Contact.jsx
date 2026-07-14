import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { themeClasses } from '../../utils/theme';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const GithubIcon = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.1, once: true });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Reset individual input errors as they type
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Your name is required.';
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    
    if (!formData.subject.trim()) {
      tempErrors.subject = 'Subject is required.';
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = 'Message content is required.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!validate()) return;
    
    setStatus('sending');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey || serviceId === 'your_service_id') {
        throw new Error('EmailJS keys are not configured. Please fill in VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your client/.env file and restart your Vite dev server.');
      }

      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        timestamp: new Date().toLocaleString()
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      
      // Return to idle after success notification
      setTimeout(() => {
        setStatus('idle');
      }, 4000);
    } catch (err) {
      console.error('Email delivery failed:', err);
      setStatus('error');
      setErrorMessage(err.text || err.message || 'Failed to send message. Please try again.');
      
      // Revert status to let them retry
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="06 — CONTACT" 
          title="Let's Build Together" 
          subtitle="Open to opportunities, collaborations, and interesting conversations."
          isInView={isInView}
        />

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start"
        >
          {/* Left Column: Contact Cards */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-6 w-full">
            {[
              {
                icon: Mail,
                title: 'Email Address',
                value: 'devipriyamarri@gmail.com',
                href: 'mailto:devipriyamarri@gmail.com',
                label: 'Send mail'
              },
              {
                icon: GithubIcon,
                title: 'GitHub Profile',
                value: 'github.com/priya7989',
                href: 'https://github.com/priya7989',
                label: 'View github'
              },
              {
                icon: LinkedinIcon,
                title: 'LinkedIn Network',
                value: 'linkedin.com/in/marridevipriya',
                href: 'https://linkedin.com/in/marridevipriya',
                label: 'Connect on LinkedIn'
              }
            ].map((method, idx) => {
              const Icon = method.icon;
              return (
                <a 
                  key={idx}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block group"
                >
                  <GlassCard className="p-6 border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.04] flex items-center gap-5 text-left transition-all duration-300 hover:border-violet-500/30 dark:hover:border-violet-500/30 hover:shadow-[0_0_20px_rgba(124,58,237,0.08)] dark:hover:shadow-[0_0_20px_rgba(124,58,237,0.1)]" hover={true} glow={false}>
                    <div className="w-12 h-12 rounded-xl bg-violetAccent/10 border border-violetAccent/20 flex items-center justify-center text-violetAccent transition-colors group-hover:bg-violetAccent/20">
                      <Icon size={20} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-black">
                        {method.title}
                      </span>
                      <span className="font-satoshi text-sm sm:text-base font-bold text-slate-900 dark:text-[#F8FAFC] mt-1 group-hover:text-cyanAccent transition-colors">
                        {method.value}
                      </span>
                    </div>
                  </GlassCard>
                </a>
              );
            })}
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7 w-full">
            <GlassCard className="p-8 border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.04] relative min-h-[460px] flex flex-col justify-center animate-none" hover={false} glow={true}>
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center p-8 select-none"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="text-emerald-400 mb-6"
                    >
                      <CheckCircle2 size={64} className="drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                    </motion.div>
                    <h3 className="font-clash text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] mb-2">Message sent successfully 🚀</h3>
                    <p className="font-satoshi text-slate-500 dark:text-slate-400 text-sm max-w-sm">
                      Thank you for reaching out. Marri Devi Priya will respond to your query shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-satoshi text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`${themeClasses.input} ${errors.name ? 'border-red-500/50 focus:border-red-500' : ''}`}
                          placeholder="e.g. Alex"
                        />
                        {errors.name && (
                          <span className="text-[10px] sm:text-xs text-red-500 font-satoshi mt-0.5">{errors.name}</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-satoshi text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`${themeClasses.input} ${errors.email ? 'border-red-500/50 focus:border-red-500' : ''}`}
                          placeholder="e.g. alex@example.com"
                        />
                        {errors.email && (
                          <span className="text-[10px] sm:text-xs text-red-500 font-satoshi mt-0.5">{errors.email}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="subject" className="font-satoshi text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={status === 'sending'}
                        className={`${themeClasses.input} ${errors.subject ? 'border-red-500/50 focus:border-red-500' : ''}`}
                        placeholder="Project Inquiry / Opportunity"
                      />
                      {errors.subject && (
                        <span className="text-[10px] sm:text-xs text-red-500 font-satoshi mt-0.5">{errors.subject}</span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-satoshi text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none">
                        Message Content
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        disabled={status === 'sending'}
                        className={`${themeClasses.input} ${errors.message ? 'border-red-500/50 focus:border-red-500' : ''} resize-none`}
                        placeholder="Describe how we can collaborate..."
                      />
                      {errors.message && (
                        <span className="text-[10px] sm:text-xs text-red-500 font-satoshi mt-0.5">{errors.message}</span>
                      )}
                    </div>

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 dark:text-red-400 text-xs sm:text-sm font-satoshi flex items-center gap-2 select-none shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                        >
                          <span>⚠️</span>
                          <span>{errorMessage || 'Failed to send message. Please try again.'}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="flex items-center justify-center gap-2.5 py-3.5 px-6 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:opacity-95 text-[#F8FAFC] font-satoshi text-xs uppercase tracking-widest font-black rounded-full transition-all duration-300 disabled:opacity-50 w-full mt-2 hover:shadow-[0_0_20px_rgba(124,58,237,0.25)] active:scale-[0.98]"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
