import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Marquee } from '../components/MarqueeTilt';
import './Contact.css';

const API_BASE = import.meta.env.VITE_API_URL || '';
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || (API_BASE ? `${API_BASE}/api/contact` : '');
const CONTACT_EMAIL = 'darshansatbhai38@gmail.com';

const marqueeItems = ["Let's Talk", 'Schedule a Call', 'Start a Project', 'Get in Touch', 'Collaborate', 'Build Together', 'Hire Me', 'Work With Me'];

const faqs = [
    { q: "What technologies do you specialize in?", a: "I specialize in Flutter for cross-platform mobile development, React/Vite for web applications, Firebase for backend services, and AI-augmented development workflows using LLMs like Gemini and GPT." },
    { q: "How long do projects typically take?", a: "Timelines vary based on complexity. A standard mobile app takes 4-6 weeks, while simpler web projects can be delivered in 1-2 weeks thanks to my AI-augmented workflow." },
    { q: "Do you offer ongoing support?", a: "Yes, I provide post-launch support and maintenance packages to ensure your application stays updated, secure, and performs optimally." },
    { q: "Can you work with existing codebases?", a: "Absolutely. I'm experienced in migrating, refactoring, and enhancing existing Flutter and React projects, including database migrations and UI overhauls." },
    { q: "What is your pricing model?", a: "I offer both fixed-price project quotes and hourly/retainer-based arrangements depending on the scope and duration of the engagement." },
];

import ScrollReveal from '../components/ScrollReveal';

const FadeUp = ({ children, delay = 0, className = "" }) => {
    return (
        <ScrollReveal delay={delay} className={className}>
            {children}
        </ScrollReveal>
    );
};

const FaqItem = ({ faq, index }) => {
    const [open, setOpen] = useState(false);
    const panelId = `faq-panel-${index}`;
    return (
        <motion.div
            className="faq-item-v2 interactive"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
        >
            <button
                type="button"
                className="faq-top-v2"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls={panelId}
            >
                <h3 style={{ margin: 0, font: 'inherit', textAlign: 'left' }}>{faq.q}</h3>
                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={20} aria-hidden="true" />
                </motion.div>
            </button>
            <motion.div
                id={panelId}
                className="faq-bottom-v2"
                initial={false}
                animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ overflow: 'hidden' }}
                aria-hidden={!open}
            >
                <p>{faq.a}</p>
            </motion.div>
        </motion.div>
    );
};

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [mailtoHref, setMailtoHref] = useState('');
    
    // Typing indicator state
    const [isTyping, setIsTyping] = useState(false);
    const typingTimeoutRef = useRef(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        
        setIsTyping(true);
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
            setIsTyping(false);
        }, 1200);
    };

    const openMailto = (reason = '') => {
        const subject = `Project inquiry from ${formData.name || 'Website visitor'}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
        const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setMailtoHref(href);
        setErrorMsg(reason);
        setStatus('mailto');
        window.location.href = href;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!CONTACT_ENDPOINT) {
            openMailto();
            return;
        }

        setStatus('sending');
        try {
            const res = await fetch(CONTACT_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const data = await res.json().catch(() => ({}));

            if (res.ok && data.success !== false && !data.error) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error(data.message || data.error || 'Could not send message');
            }
        } catch (err) {
            openMailto(`${err?.message || 'Mail service unavailable'} — opening your email app instead.`);
        }
    };

    const btnLabel = {
        idle:    'Send Message',
        sending: 'Sending...',
        success: 'Message Sent ✓',
        mailto:  'Email App Opened ✓',
        error:   `Error: ${errorMsg}`,
    }[status];

    return (
        <div className="contact-v2">
            
            {/* ═══════ HERO SECTION ═══════ */}
            <section className="contact-hero-v2">
                <div className="hero-v2-content">
                    <motion.h1 
                        className="hero-v2-title"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="hollow-text interactive">SAY</span><br/>
                        HELLO
                    </motion.h1>
                </div>
            </section>

            {/* ═══════ FORM & INFO SECTION ═══════ */}
            <section className="padding-global padding-section-large" style={{ paddingTop: '0' }}>
                <div className="container-large">
                    <div className="contact-grid">
                        
                        {/* Contact Info */}
                        <FadeUp className="contact-info">
                            <h3 className="contact-info-title">Let's start a project together.</h3>
                            <p className="contact-info-desc">Fill out the form and I'll get back to you within 24 hours. Or, just shoot me a direct email.</p>
                            
                            <div className="contact-methods">
                                <a href="mailto:darshansatbhai38@gmail.com" className="interactive method-link">
                                    darshansatbhai38@gmail.com <ArrowUpRight size={16}/>
                                </a>
                                <a href="https://www.linkedin.com/in/darshan-satbhai-212600423" target="_blank" rel="noreferrer" className="interactive method-link">
                                    LinkedIn <ArrowUpRight size={16}/>
                                </a>
                            </div>
                        </FadeUp>

                        {/* Minimalist Form */}
                        <FadeUp delay={0.2} className="contact-form-wrapper">
                            <form className="sleek-form" onSubmit={handleSubmit}>
                                <div className="input-group interactive">
                                    <input id="contact-name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required placeholder=" " />
                                    <label htmlFor="contact-name">Your Name</label>
                                </div>
                                
                                <div className="input-group interactive">
                                    <input id="contact-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required placeholder=" " />
                                    <label htmlFor="contact-email">Email Address</label>
                                </div>
                                
                                <div className="input-group interactive">
                                    <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder=" " />
                                    <label htmlFor="contact-message">Project Details</label>
                                </div>

                                <AnimatePresence>
                                    {isTyping && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="typing-indicator-wrapper"
                                            style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: '#a0a0a0', fontSize: '0.9rem' }}
                                        >
                                            <div className="typing-dots">
                                                <span className="dot"></span>
                                                <span className="dot"></span>
                                                <span className="dot"></span>
                                            </div>
                                            Someone is typing...
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <button
                                    type="submit"
                                    className={`interactive-btn-large interactive ${status === 'error' ? 'btn-error' : ''}`}
                                    disabled={status === 'sending'}
                                    style={{ width: '100%', marginTop: '1rem', background: status === 'success' || status === 'mailto' ? '#10b981' : 'white' }}
                                >
                                    {btnLabel}
                                </button>
                                {(status === 'mailto' || status === 'error') && (
                                    <p role="status" aria-live="polite" style={{ marginTop: '0.9rem', fontSize: '0.88rem', color: '#b8bfd4', lineHeight: 1.5 }}>
                                        {errorMsg || 'Opening your email app…'}{' '}
                                        {status === 'mailto' && (
                                            <>
                                                If nothing opens, <a href={mailtoHref || `mailto:${CONTACT_EMAIL}`} style={{ color: '#aeb9ff', textDecoration: 'underline' }}>send it directly</a> or email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#aeb9ff', textDecoration: 'underline' }}>{CONTACT_EMAIL}</a>.
                                            </>
                                        )}
                                    </p>
                                )}
                            </form>
                        </FadeUp>
                    </div>
                </div>
            </section>

            <Marquee items={marqueeItems} />

            {/* ═══════ FAQ SECTION ═══════ */}
            <section className="padding-global padding-section-large">
                <div className="container-large">
                    <FadeUp>
                        <h2 className="section-label" style={{ margin: 0 }}>Frequently Asked Questions</h2>
                    </FadeUp>
                    <div className="faq-list-v2">
                        {faqs.map((faq, idx) => (
                            <FaqItem key={idx} faq={faq} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            <Marquee items={marqueeItems} reverse />

        </div>
    );
};

export default Contact;
