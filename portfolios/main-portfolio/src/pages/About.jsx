import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Download } from 'lucide-react';
import { Marquee } from '../components/MarqueeTilt';
import GitHubStats from '../components/GitHubStats';
import Tilt from 'react-parallax-tilt';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ParallaxBackground from '../components/ParallaxBackground';
import './About.css';

import ScrollReveal from '../components/ScrollReveal';

const FadeUp = ({ children, delay = 0, className = "" }) => {
    return (
        <ScrollReveal delay={delay} className={className}>
            {children}
        </ScrollReveal>
    );
};

const marqueeItems = ['Flutter', 'React', 'Firebase', 'Node.js', 'Framer Motion', 'Dart', 'Riverpod', 'Vite', 'Django', 'Python', 'Prompt Engineering', 'AI Development'];

const experience = [
    { role: "Mobile App Intern (Flutter) · Praxinfo", period: "May 2026 - Jun 2026", desc: "Summer internship at Praxinfo, Navrangpura, Ahmedabad. Built Flutter mobile screens, reusable widget trees and structured app architecture." },
    { role: "Web Development Intern · Praxinfo", period: "Jun 2025 - Jul 2025", desc: "One-month summer training in web development at Praxinfo, Navrangpura, Ahmedabad. Built responsive HTML and CSS pages with weekly reviews." },
    { role: "Freelance & Personal Projects", period: "2024 - Present", desc: "Building and shipping web and mobile apps end to end: Flutter apps like Echo Music, web tools like SpiddyWeb, and developer extensions like CodeDoctor and LazyReadme." }
];

const education = [
    { role: "B.Sc. Information Technology · Shreyarth University", period: "2024 - Present", desc: "Studying web design, programming fundamentals, C programming and databases while shipping real projects in Ahmedabad." },
    { role: "HSC Science (GSEB) · Shree S.D. Vyas Sharda Shikshan Sankul", period: "2022 - 2024", desc: "Completed Class 12 Science in 2024 with 69.33% and Class 10 SSC in 2022 with 74.16%." }
];

const About = () => {
    return (
        <div className="about-v2">
            <ParallaxBackground text1="ENGINEER" text2="INNOVATE" text3="CREATE" />
            
            {/* ═━═━═━═━═━═━═ HERO SECTION ═━═━═━═━═━═━═ */}
            <section className="about-hero-v2">
                <div className="hero-v2-content">
                    <motion.h1 
                        className="hero-v2-title"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="hollow-text interactive">ABOUT</span><br/>
                        DARSHAN
                    </motion.h1>
                    
                    <motion.div 
                        className="about-bio"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                    >
                        <p>I'm Darshan Satbhai — a Flutter and React developer from Ahmedabad, India, and a B.Sc. IT student at Shreyarth University. I build fast mobile and web apps with Firebase, clean Flutter interfaces and practical AI integrations. I've completed two internships at Praxinfo and shipped 10+ live projects.</p>
                        
                        <a
                            href="/Darshan_Fresher_Resume.pdf"
                            download="Darshan_Satbhai_Resume.pdf"
                            className="interactive-btn interactive"
                            style={{ marginTop: '2rem' }}
                        >
                            <Download size={18} /> Download Resume
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* MARQUEE */}
            <Marquee items={marqueeItems} />

            {/* ═━═━═━═━═━═━═ EXPERIENCE TIMELINE ═━═━═━═━═━═━═ */}
            <section className="padding-global">
                <div className="container-large">
                    <FadeUp>
                        <div className="section-label">Experience Journey</div>
                    </FadeUp>
                    <ExperienceTimeline experience={experience} />
                </div>
            </section>

            {/* ═━═━═━═━═━═━═ EDUCATION TIMELINE ═━═━═━═━═━═━═ */}
            <section className="padding-global" style={{ paddingTop: '2rem' }}>
                <div className="container-large">
                    <FadeUp>
                        <div className="section-label">Academic Background</div>
                    </FadeUp>
                    <ExperienceTimeline experience={education} />
                </div>
            </section>

            {/* ═━═━═━═━═━═━═ DESIGN PHILOSOPHY ═━═━═━═━═━═━═ */}
            <section className="padding-global padding-section-large" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <div className="container-large">
                    <div className="philosophy-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <FadeUp delay={0.1}>
                            <div className="phil-card" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Clean Architecture</h3>
                                <p style={{ color: '#888', lineHeight: '1.6' }}>I believe in writing code that is as beautiful under the hood as it is on the screen. Modular, scalable, and maintainable systems are the foundation of my work.</p>
                            </div>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <div className="phil-card" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Performance First</h3>
                                <p style={{ color: '#888', lineHeight: '1.6' }}>Latency is the enemy of immersion. I optimize bundle sizes, leverage WebGL where necessary, and ensure that every interaction hits a smooth 60fps.</p>
                            </div>
                        </FadeUp>
                        <FadeUp delay={0.3}>
                            <div className="phil-card" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>AI-Native Mindset</h3>
                                <p style={{ color: '#888', lineHeight: '1.6' }}>I don't just use AI; I orchestrate it. By deeply integrating LLMs into my workflow, I can prototype, iterate, and deploy at a velocity that traditional methods cannot match.</p>
                            </div>
                        </FadeUp>
                    </div>
                </div>
            </section>

            {/* ═━═━═━═━═━═━═ MY WORKSPACE / HARDWARE ═━═━═━═━═━═━═ */}
            <section className="padding-global padding-section-large" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <div className="container-large">
                    <FadeUp>
                        <div className="section-label">My Setup & Gear</div>
                    </FadeUp>
                    <div className="workspace-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                        marginTop: '2rem'
                    }}>
                        {[
                            { name: 'VS Code & Cursor', type: 'Primary Editors' },
                            { name: 'MacBook & Windows', type: 'Cross-Platform Dev' },
                            { name: 'GitHub Copilot / Gemini', type: 'AI Assistants' },
                            { name: 'Mechanical Keyboard', type: 'Daily Driver' },
                        ].map((gear, i) => (
                            <FadeUp delay={i * 0.1} key={i}>
                                <div style={{
                                    padding: '1.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    background: 'rgba(0,0,0,0.5)',
                                    textAlign: 'center'
                                }}>
                                    <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{gear.name}</h4>
                                    <span style={{ color: '#666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{gear.type}</span>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═━═━═━═━═━═━═ SKILLS / TECH STACK BENTO ═━═━═━═━═━═━═ */}
            <section className="bento-section padding-global padding-section-large" style={{ paddingTop: 0 }}>
                <div className="container-large">
                    <FadeUp>
                        <div className="section-label">Tech Stack</div>
                    </FadeUp>
                    <div className="bento-grid">
                        {[
                            { cat: 'Mobile',     skills: ['Flutter', 'Dart', 'Riverpod', 'Hive'] },
                            { cat: 'Frontend',   skills: ['React', 'JavaScript', 'Tailwind', 'Framer'] },
                            { cat: 'Backend',    skills: ['Firebase', 'Node.js', 'Socket.io', 'REST'] },
                            { cat: 'AI & Tools', skills: ['Gemini', 'GPT-4', 'Claude', 'Git'] },
                        ].map((group, idx) => (
                            <FadeUp key={idx} delay={idx * 0.1} className="bento-small interactive">
                                <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2000} className="bento-item" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', height: '100%' }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{group.cat}</h3>
                                    <div className="skill-tags">
                                        {group.skills.map((skill, sIdx) => (
                                            <span key={sIdx} className="skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </Tilt>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ GITHUB LIVE DATA ═══════ */}
            <section className="bento-section padding-global padding-section-large" style={{ paddingTop: 0 }}>
                <div className="container-large">
                    <FadeUp>
                        <div className="section-label">GitHub Activity</div>
                    </FadeUp>
                    <GitHubStats />
                </div>
            </section>

        </div>
    );
};

export default About;
