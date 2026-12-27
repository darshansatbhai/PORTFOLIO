import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Share2, Shield, Smartphone, Monitor, Info, ArrowRight, ExternalLink, Lock, Clock, Zap, Code, Terminal, Sparkles, FileText } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Projects.css';

const PROJECTS_DATA = {
    windeck: {
        id: 'windeck',
        title: 'WinDeck - PC Control Suite',
        developer: 'Darshan Satbhai',
        category: 'Productivity',
        price: 'Free',
        platform: 'Utility',
        age: 'E',
        iconUrl: '/playstore_icon.webp',
        actionBtn: { text: 'Open App', link: 'https://windeck-app.vercel.app/' },
        githubLink: 'https://github.com/darshansatbhai/WINDECK',
        gallery: [
            '/windeck/1_connect_pc.webp',
            '/windeck/2_launch_apps.webp',
            '/windeck/3_system_control.webp',
            '/windeck/4_website_access.webp',
            '/windeck/5_app_specific_controls.webp'
        ],
        aboutDesc: (
            <>
                <strong>Turn your smartphone into a wireless PC control panel.</strong><br /><br />
                WinDeck is a full-stack, open-ecosystem wireless control suite that turns any Android smartphone into an ultra-low-latency, encrypted, custom touch-screen control panel for Windows PCs over local Wi-Fi.<br /><br />
                Instead of spending ₹15,000+ on hardware macro pads, use WinDeck to launch apps, control media, execute complex PowerShell macros, monitor system telemetry, and stream your phone camera seamlessly.
            </>
        ),
        featuresTitle: 'App Features',
        featuresDesc: 'Here are the features that make WinDeck the ultimate wireless control suite for Windows.',
        features: [
            {
                icon: <Monitor size={24} />,
                title: 'Dynamic Context Auto-Switching',
                desc: 'Automatically detects the active foreground app on Windows and updates the layout with app-specific tiles.'
            },
            {
                icon: <Smartphone size={24} />,
                title: 'Zero-Latency Gyro Air Mouse',
                desc: 'Uses native Win32 APIs to turn the phone\'s gyroscope into a high-precision wireless mouse with <5ms latency.'
            },
            {
                icon: <Shield size={24} />,
                title: 'AES-256 Encrypted Security',
                desc: 'End-to-end encrypted local Socket.IO communication with built-in Anti-Brute-Force security.'
            }
        ],
        devStack: 'Mobile: Flutter 3.x, Dart, Provider, Socket.IO\nPC Server: Electron.js, Node.js, TailwindCSS, PowerShell IPC, C# Native'
    },
    spiddy: {
        id: 'spiddy',
        title: 'SpiddyWeb',
        developer: 'Darshan Satbhai',
        category: 'Secure & Anonymous File Sharing',
        price: 'Free',
        platform: 'Web App',
        age: 'E',
        iconUrl: '/spiddy/icon.webp',
        actionBtn: { text: 'Open App', link: 'https://spiddy-web.vercel.app' },
        githubLink: 'https://github.com/darshansatbhai/Spiddy-Web',
        gallery: [
            '/spiddy/1.webp',
            '/spiddy/2.webp',
            '/spiddy/3.webp',
            '/spiddy/4.webp',
            '/spiddy/5.webp'
        ],
        aboutDesc: (
            <>
                <strong>Fast, anonymous, and secure temporary file-sharing.</strong><br /><br />
                SpiddyWeb allows users to easily drop files (up to 2GB) and share them anywhere using a unique, secret 6-digit PIN without any registration or tracking.
            </>
        ),
        featuresTitle: 'Key Features',
        featuresDesc: 'With great power comes great file sharing.',
        features: [
            {
                icon: <Lock size={24} />,
                title: '100% Anonymous & Secure',
                desc: 'No sign-ups or login required. Files are protected by a secret 6-digit PIN.'
            },
            {
                icon: <Clock size={24} />,
                title: 'Auto Self-Destruct',
                desc: 'Privacy-first approach where files automatically expire and delete after 24 hours.'
            },
            {
                icon: <Zap size={24} />,
                title: 'Lightning Fast & Serverless',
                desc: 'Built on Django and deployed on Vercel\'s edge network for zero-downtime, rapid uploads, and downloads.'
            }
        ],
        devStack: 'Frontend: HTML5, CSS3, Vanilla JavaScript\nBackend: Python, Django, Vercel Serverless Functions\nAssets/CDN: GitHub Raw CDN'
    },
    codedoctor: {
        id: 'codedoctor',
        title: 'CodeDoctor',
        developer: 'Darshan Satbhai',
        category: 'Developer Tools',
        price: 'Free',
        platform: 'VS Code Extension',
        age: 'Dev',
        iconUrl: '/codedoctor/icon.webp',
        actionBtn: { text: 'Marketplace', link: 'https://marketplace.visualstudio.com/items?itemName=satbhai444.codedoctor' },
        githubLink: 'https://github.com/darshansatbhai/codedoctor',
        gallery: [],
        aboutDesc: (
            <>
                <strong>AI-powered error explainer and fixer right in your VS Code.</strong><br /><br />
                CodeDoctor is a smart VS Code extension that lives in your sidebar, monitors your active files, and uses AI to explain confusing errors and generate one-click fixes instantly.
            </>
        ),
        featuresTitle: 'Extension Features',
        featuresDesc: 'Boost your coding speed with AI-assisted debugging.',
        features: [
            {
                icon: <Code size={24} />,
                title: 'Active File Error Tracking',
                desc: 'Automatically lists all errors in your currently active file.'
            },
            {
                icon: <Sparkles size={24} />,
                title: 'AI Explain & Fix',
                desc: 'Get human-readable explanations of complex errors and instantly apply fixes.'
            }
        ],
        devStack: 'TypeScript, VS Code Extension API, Node.js\nLLM Integration'
    },
    lazyreadme: {
        id: 'lazyreadme',
        title: 'LazyReadme',
        developer: 'Darshan Satbhai',
        category: 'Productivity',
        price: 'Free',
        platform: 'VS Code Extension',
        age: 'Dev',
        iconUrl: '/lazyreadme/icon.webp',
        actionBtn: { text: 'Marketplace', link: 'https://marketplace.visualstudio.com/items?itemName=satbhai444.lazyreadme' },
        githubLink: 'https://github.com/darshansatbhai/lazyreadme',
        gallery: [],
        aboutDesc: (
            <>
                <strong>Never write a README from scratch again.</strong><br /><br />
                LazyReadme uses Google's Gemini AI to scan your project folders directly from the VS Code Explorer and generate high-quality, comprehensive README.md files with a single right-click.
            </>
        ),
        featuresTitle: 'Extension Features',
        featuresDesc: 'Focus on coding, let AI write the documentation.',
        features: [
            {
                icon: <Terminal size={24} />,
                title: 'Explorer Context Menu',
                desc: 'Right-click any folder to instantly generate a README.'
            },
            {
                icon: <FileText size={24} />,
                title: 'Gemini AI Powered',
                desc: 'Deeply analyzes your project structure using the latest Google Gen AI models.'
            }
        ],
        devStack: 'TypeScript, VS Code Extension API, @google/genai'
    },
    my3dportfolio: {
        id: 'my3dportfolio',
        title: 'My 3D Portfolio',
        developer: 'Darshan Satbhai',
        category: 'Portfolio / 3D Web Experience',
        price: 'Free',
        platform: 'Web App',
        age: 'E',
        iconUrl: '/project-icons/my3dportfolio.webp',
        actionBtn: { text: 'View Portfolio', link: 'https://my-3d-portfolio-cyan.vercel.app/' },
        githubLink: 'https://github.com/darshansatbhai/my-3d-portfolio',
        gallery: [
            '/project-icons/my3dportfolio.webp'
        ],
        aboutDesc: (
            <>
                <strong>An immersive 3D web experience serving as a personal portfolio.</strong><br /><br />
                This project features an interactive 3D room built with React Three Fiber. Users can explore the room, interact with objects to discover information, and enjoy a built-in music player and dark mode toggle.
            </>
        ),
        featuresTitle: 'Key Features',
        featuresDesc: 'Interactive elements hidden within the 3D environment.',
        features: [
            {
                icon: <Sparkles size={24} />,
                title: 'Interactive 3D Environment',
                desc: 'Click on objects like the laptop, photoframe, or cupboard to reveal project and skills information.'
            },
            {
                icon: <Zap size={24} />,
                title: 'Dynamic Lighting & Audio',
                desc: 'Toggle dark mode by clicking the lamp and play background music by clicking the speaker.'
            }
        ],
        devStack: 'Frontend: React, @react-three/fiber, @react-three/drei, Three.js'
    },
    solarsystem: {
        id: 'solarsystem',
        title: 'Solar System Explorer',
        developer: 'Darshan Satbhai',
        category: '3D Visualization / Education',
        price: 'Free',
        platform: 'Web App',
        age: 'E',
        iconUrl: '/project-icons/solarsystem.webp',
        actionBtn: { text: 'Explore System', link: 'https://solar-system-exploreerr.vercel.app/' },
        githubLink: 'https://github.com/darshansatbhai/Solar-System-Explorer',
        gallery: [
            '/project-icons/solarsystem.webp'
        ],
        aboutDesc: (
            <>
                <strong>A stunning interactive 3D visualization of our solar system.</strong><br /><br />
                Explore the planets, moons, and spacecraft with real orbital mechanics. Click on any celestial body to learn facts, take guided tours, and control orbit animation speeds in this educational webgl simulator.
            </>
        ),
        featuresTitle: 'App Features',
        featuresDesc: 'Discover the universe right from your browser.',
        features: [
            {
                icon: <Info size={24} />,
                title: 'Guided Tours & Planet Info',
                desc: 'Select planets or spacecraft to view detailed facts, or sit back and take a guided tour of the solar system.'
            },
            {
                icon: <Terminal size={24} />,
                title: 'Interactive Controls',
                desc: 'Adjust orbit speeds, toggle between light and dark themes, and share or download your current view.'
            }
        ],
        devStack: 'Three.js, HTML, CSS, Vanilla JavaScript, WebGL'
    },
    urbanrunner: {
        id: 'urbanrunner',
        title: 'Urban Runner',
        developer: 'Darshan Satbhai',
        category: '3D Browser Game',
        price: 'Free',
        platform: 'Web Game',
        age: 'E',
        iconUrl: '/urban-runner-icon.webp',
        actionBtn: { text: 'View Source', link: 'https://github.com/darshansatbhai/urban-runner' },
        githubLink: 'https://github.com/darshansatbhai/urban-runner',
        gallery: [
            '/urban-runner-icon.webp'
        ],
        aboutDesc: (
            <>
                <strong>A fast-paced 3D endless runner game.</strong><br /><br />
                Built with Three.js and Rapier Physics, Urban Runner puts you in the shoes of a street runner dodging trains and collecting coins. Progress through an endlessly generated city and unlock new characters and skateboards!
            </>
        ),
        featuresTitle: 'Game Mechanics',
        featuresDesc: 'Endless fun with physics-based movement.',
        features: [
            {
                icon: <Zap size={24} />,
                title: 'Action-Packed Gameplay',
                desc: '3-lane movement with jumping, sliding, and an unlockable skateboard shield. Difficulty increases as you survive.'
            },
            {
                icon: <Lock size={24} />,
                title: 'Progression System',
                desc: 'Collect coins to unlock 5 unique characters and skateboards, with data persistently saved.'
            },
            {
                icon: <Sparkles size={24} />,
                title: 'Procedural Audio',
                desc: 'Web Audio API sounds for every action (jump, slide, coin, hit) without any external audio files!'
            }
        ],
        devStack: 'Frontend: Three.js, Rapier Physics (WASM), Vite, Web Audio API\nDeployment: Vercel'
    },
    moneymate: {
        id: 'moneymate',
        title: 'MoneyMate AI',
        developer: 'Darshan Satbhai',
        category: 'AI & Fintech · Telegram Bot',
        price: 'Free',
        platform: 'Telegram Bot',
        age: 'E',
        iconUrl: '/project-icons/moneymate.svg',
        actionBtn: { text: 'Open Website', link: 'https://moneymate-website.vercel.app' },
        githubLink: 'https://github.com/darshansatbhai/MoneyMate',
        gallery: [],
        aboutDesc: (
            <>
                <strong>Personal finance on Telegram, in plain language.</strong><br /><br />
                MoneyMate AI is a conversational Telegram bot that reads normal Hindi, English or Hinglish messages and turns them into structured expense, income and udhaar entries. Ask for a monthly summary and get a clean breakdown without opening a spreadsheet.
            </>
        ),
        featuresTitle: 'Bot Features',
        featuresDesc: 'Built for everyday money tracking in chat.',
        features: [
            { icon: <Sparkles size={24} />, title: 'Natural Language Parsing', desc: 'Type a message like “chai 20” or “paid Rohan 500” and the bot logs it.' },
            { icon: <FileText size={24} />, title: 'Expense, Income & Udhaar', desc: 'Separate ledgers for daily spend, incoming payments and money lent to friends.' },
            { icon: <Zap size={24} />, title: 'Monthly Summaries', desc: 'Get a quick monthly report right inside the Telegram chat.' }
        ],
        devStack: 'Backend: Python, AI NLP, SQLite\nPlatform: Telegram Bot API\nDeployment: Vercel'
    },
    satbhaiupi: {
        id: 'satbhaiupi',
        title: 'Satbhai UPI',
        developer: 'Darshan Satbhai',
        category: 'Fintech Simulator · Java',
        price: 'Free',
        platform: 'Web App',
        age: 'E',
        iconUrl: '/project-icons/satbhaiupi.svg',
        actionBtn: { text: 'Open App', link: 'https://satbhai-upi-app.onrender.com' },
        githubLink: 'https://github.com/darshansatbhai/satbhai-upi-app',
        gallery: [],
        aboutDesc: (
            <>
                <strong>A UPI payment simulator with real accounting logic.</strong><br /><br />
                Satbhai UPI models how real UPI transfers work: atomic debits and credits, double-entry ledger rows and QR-based payments. It is a mobile-first Java and SQLite app built to learn and demonstrate safe payment flows.
            </>
        ),
        featuresTitle: 'App Features',
        featuresDesc: 'Payment mechanics built with correctness in mind.',
        features: [
            { icon: <Lock size={24} />, title: 'Double-Entry Ledger', desc: 'Every transfer writes balanced debit and credit entries in SQLite.' },
            { icon: <Zap size={24} />, title: 'QR Pay & Receive', desc: 'Generate and scan QR codes for instant peer transfers.' },
            { icon: <FileText size={24} />, title: 'Receipts & History', desc: 'Each transaction gets a receipt and appears in a responsive history view.' }
        ],
        devStack: 'Backend: Java, SQLite, REST API\nFrontend: HTML, CSS\nDeployment: Render'
    },
    echo: {
        id: 'echo',
        title: 'Echo Music',
        developer: 'Darshan Satbhai',
        category: 'Music Player · Flutter',
        price: 'Free',
        platform: 'Android App',
        age: 'E',
        iconUrl: '/music_player.webp',
        actionBtn: { text: 'Visit Website', link: 'https://echomusic.fun' },
        githubLink: 'https://github.com/darshansatbhai/Echo-Music',
        gallery: ['/music_player.webp'],
        aboutDesc: (
            <>
                <strong>A clean, ad-free music player for Android.</strong><br /><br />
                Echo Music is a Flutter-based Android player built for distraction-free listening. It shows time-synced lyrics next to album art, lets you cache tracks offline and gives you full control over the play queue.
            </>
        ),
        featuresTitle: 'Player Features',
        featuresDesc: 'Small details that make daily listening better.',
        features: [
            { icon: <Sparkles size={24} />, title: 'Synced Lyrics', desc: 'Time-matched lyrics that scroll along with the current song.' },
            { icon: <Clock size={24} />, title: 'Offline Downloads', desc: 'Cache your favourite tracks and listen without a network.' },
            { icon: <Zap size={24} />, title: 'Custom Queues', desc: 'Reorder and manage the queue with responsive touch gestures.' }
        ],
        devStack: 'Mobile: Flutter, Dart, Audio Service\nPlatform: Android'
    }
};

const Projects = () => {
    const { projectId } = useParams();
    const validId = projectId && PROJECTS_DATA[projectId] ? projectId : 'windeck';
    const [activeId, setActiveId] = useState(validId);

    useEffect(() => {
        setActiveId(validId);
    }, [validId]);

    const project = PROJECTS_DATA[activeId];
    const otherProjects = Object.values(PROJECTS_DATA).filter(p => p.id !== activeId);

    useEffect(() => {
        const id = 'project-jsonld';
        let el = document.getElementById(id);
        if (!el) {
            el = document.createElement('script');
            el.type = 'application/ld+json';
            el.id = id;
            document.head.appendChild(el);
        }
        if (!projectId) {
            el.textContent = JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: 'Projects by Darshan Satbhai',
                itemListElement: Object.values(PROJECTS_DATA).map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.title,
                    url: `https://www.daarshannexaa.in/projects/${p.id}`
                }))
            });
        } else {
            el.textContent = JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: project.title,
                description: project.category + ' project by Darshan Satbhai.',
                url: `https://www.daarshannexaa.in/projects/${project.id}`,
                applicationCategory: project.category,
                operatingSystem: project.platform,
                author: {
                    '@type': 'Person',
                    '@id': 'https://www.daarshannexaa.in/#person',
                    name: 'Darshan Satbhai',
                    url: 'https://www.daarshannexaa.in/'
                },
                sameAs: [project.actionBtn.link, project.githubLink].filter(Boolean)
            });
        }
        return () => { el?.remove(); };
    }, [project, projectId]);

    if (!projectId) {
        const allProjects = Object.values(PROJECTS_DATA);
        return (
            <div className="ps-wrapper">
                <div className="ps-container">
                    <nav aria-label="Breadcrumb" className="ps-breadcrumb">
                        <Link to="/">Home</Link><span>/</span><span aria-current="page">Projects</span>
                    </nav>
                    <header className="ps-header ps-index-header">
                        <div className="ps-app-details">
                            <h1 className="ps-title">Projects by Darshan Satbhai</h1>
                            <p className="ps-developer">Flutter apps, React websites, AI tools and games — 10 live projects.</p>
                            <p className="ps-category">Ahmedabad, India · Built by Darshan Satbhai</p>
                        </div>
                    </header>
                    <section aria-label="All projects">
                        <div className="ps-suggestions-grid ps-all-grid">
                            {allProjects.map(p => (
                                <Link key={p.id} to={`/projects/${p.id}`} className="ps-suggestion-card interactive ps-project-card">
                                    <div className="ps-suggestion-icon">
                                        <img src={p.iconUrl} alt={`${p.title} icon`} loading="lazy" />
                                    </div>
                                    <div className="ps-suggestion-details">
                                        <h2>{p.title}</h2>
                                        <p>{p.category}</p>
                                        <p className="ps-project-desc">{p.d}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        );
    }

    return (
        <div className="ps-wrapper">
            <div className="ps-container">
                
                {/* ═══════ BREADCRUMB ═══════ */}
                <nav aria-label="Breadcrumb" className="ps-breadcrumb">
                    <Link to="/">Home</Link><span>/</span><Link to="/projects">Projects</Link><span>/</span><span aria-current="page">{project.title}</span>
                </nav>

                {/* ═══════ HEADER ═══════ */}
                <header className="ps-header">
                    <div className="ps-app-icon">
                        <img src={project.iconUrl} alt={`${project.title} Icon`} loading="lazy" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                    </div>
                    <div className="ps-app-details">
                        <h1 className="ps-title">{project.title}</h1>
                        <p className="ps-developer">{project.developer}</p>
                        <p className="ps-category">{project.category}</p>
                    </div>
                </header>

                {/* ═══════ STATS ROW ═══════ */}
                <ScrollReveal delay={0.1}>
                <div className="ps-stats-row">
                    <div className="ps-stat">
                        <div className="ps-stat-value">{project.price}</div>
                        <div className="ps-stat-label">Price</div>
                    </div>
                    <div className="ps-stat">
                        <div className="ps-stat-value">{project.platform}</div>
                        <div className="ps-stat-label">Category</div>
                    </div>
                    <div className="ps-stat">
                        <div className="ps-stat-value">
                            <span style={{ border: '1px solid #9aa0a6', padding: '0 4px', borderRadius: '4px', fontSize: '0.8rem' }}>{project.age}</span>
                        </div>
                        <div className="ps-stat-label">Everyone</div>
                    </div>
                </div>
                </ScrollReveal>

                {/* ═══════ ACTION BAR ═══════ */}
                <ScrollReveal delay={0.2}>
                <div className="ps-action-bar">
                    <a href={project.actionBtn.link} target="_blank" rel="noopener noreferrer" className="ps-btn-install interactive">
                        {project.actionBtn.text}
                    </a>
                    {project.githubLink ? (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="ps-btn-icon interactive" aria-label="GitHub">
                            <ExternalLink size={20} />
                        </a>
                    ) : (
                        <button className="ps-btn-icon interactive" aria-label="Share">
                            <Share2 size={20} />
                        </button>
                    )}
                </div>
                </ScrollReveal>

                {/* ═══════ SCREENSHOTS GALLERY ═══════ */}
                <ScrollReveal delay={0.3}>
                <div className="ps-gallery">
                    {project.gallery.map((imgSrc, idx) => (
                        <img key={idx} src={imgSrc} alt={`${project.title} Screenshot ${idx + 1}`} loading="lazy" className="ps-gallery-img" />
                    ))}
                </div>
                </ScrollReveal>

                {/* ═══════ ABOUT THIS APP ═══════ */}
                <ScrollReveal delay={0.1}>
                <section className="ps-section">
                    <div className="ps-section-header">
                        <h2 className="ps-section-title">About this app</h2>
                        <ArrowRight size={20} className="ps-section-arrow" />
                    </div>
                    <div className="ps-body-text">
                        {project.aboutDesc}
                    </div>
                </section>
                </ScrollReveal>

                {/* ═══════ FEATURES ═══════ */}
                <ScrollReveal delay={0.2}>
                <section className="ps-section">
                    <div className="ps-section-header">
                        <h2 className="ps-section-title">{project.featuresTitle}</h2>
                        <ArrowRight size={20} className="ps-section-arrow" />
                    </div>
                    <div className="ps-card">
                        <h3 className="ps-card-title">Capabilities</h3>
                        <p className="ps-card-desc">{project.featuresDesc}</p>
                        
                        {project.features.map((feat, idx) => (
                            <div key={idx} className="ps-feature-item">
                                <div className="ps-feature-icon">
                                    {feat.icon}
                                </div>
                                <div className="ps-feature-content">
                                    <h4>{feat.title}</h4>
                                    <p>{feat.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                </ScrollReveal>

                {/* ═══════ DEVELOPER INFO ═══════ */}
                <ScrollReveal delay={0.2}>
                <section className="ps-section">
                    <div className="ps-section-header">
                        <h2 className="ps-section-title">Developer Info</h2>
                        <ArrowRight size={20} className="ps-section-arrow" />
                    </div>
                    <div className="ps-feature-item">
                        <Info className="ps-feature-icon" size={24} />
                        <div className="ps-feature-content">
                            <h4>Tech Stack</h4>
                            <p style={{ whiteSpace: 'pre-line' }}>{project.devStack}</p>
                        </div>
                    </div>
                </section>
                </ScrollReveal>

                {/* ═══════ AI METRICS (Only for WinDeck) ═══════ */}
                {project.id === 'windeck' && (
                    <ScrollReveal delay={0.3}>
                    <section className="ps-section">
                        <div className="ps-section-header">
                            <h2 className="ps-section-title" style={{ color: '#27c93f' }}>AI Architecture Metrics</h2>
                            <ArrowRight size={20} className="ps-section-arrow" />
                        </div>
                        <div className="ps-card" style={{ borderLeft: '4px solid #27c93f' }}>
                            <h3 className="ps-card-title">Prompt Engineering Data</h3>
                            <p className="ps-card-desc">Built 10x faster leveraging advanced LLM orchestration.</p>
                            
                            <div className="ps-stats-row" style={{ marginTop: '1rem', borderTop: 'none', padding: 0 }}>
                                <div className="ps-stat">
                                    <div className="ps-stat-value" style={{ color: '#fff' }}>14</div>
                                    <div className="ps-stat-label">Master Prompts</div>
                                </div>
                                <div className="ps-stat">
                                    <div className="ps-stat-value" style={{ color: '#fff' }}>12.5K</div>
                                    <div className="ps-stat-label">Lines Generated</div>
                                </div>
                                <div className="ps-stat">
                                    <div className="ps-stat-value" style={{ color: '#fff' }}>3 Days</div>
                                    <div className="ps-stat-label">Dev Time</div>
                                </div>
                            </div>
                        </div>
                    </section>
                    </ScrollReveal>
                )}
                
                {/* ═══════ MORE BY DEVELOPER (Suggestion Cards) ═══════ */}
                <ScrollReveal delay={0.4}>
                <section className="ps-section" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
                    <div className="ps-section-header">
                        <h2 className="ps-section-title">More by Developer</h2>
                    </div>
                    
                    <div className="ps-suggestions-grid">
                        {otherProjects.map(p => (
                            <Link key={p.id} to={`/projects/${p.id}`} className="ps-suggestion-card interactive" onClick={() => { setActiveId(p.id); window.scrollTo({ top: 0 }); }}>
                                <div className="ps-suggestion-icon">
                                    <img src={p.iconUrl} alt={p.title} loading="lazy" />
                                </div>
                                <div className="ps-suggestion-details">
                                    <h3>{p.title}</h3>
                                    <p>{p.category.split('·')[0].trim()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default Projects;
