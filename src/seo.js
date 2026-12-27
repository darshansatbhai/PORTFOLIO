export const SITE_URL = 'https://www.daarshannexaa.in';

export const PROJECT_NAMES = {
  windeck: 'WinDeck — PC Control Suite',
  moneymate: 'MoneyMate AI',
  satbhaiupi: 'Satbhai UPI',
  spiddy: 'SpiddyWeb',
  echo: 'Echo Music',
  codedoctor: 'CodeDoctor',
  lazyreadme: 'LazyReadme',
  my3dportfolio: 'My 3D Portfolio',
  solarsystem: 'Solar System Explorer',
  urbanrunner: 'Urban Runner',
};

const PROJECT_META = {
  windeck: {
    title: 'WinDeck — Wireless PC Control Suite | Darshan Satbhai',
    description: 'WinDeck turns an Android phone into a wireless, encrypted control deck for Windows with a gyro air mouse, app shortcuts and clipboard sync. Built by Darshan Satbhai with Flutter, Electron and Socket.IO.',
  },
  moneymate: {
    title: 'MoneyMate AI — AI Telegram Expense Tracker | Darshan Satbhai',
    description: 'MoneyMate AI is a Telegram bot that tracks expenses, income and udhaar from plain Hindi, English or Hinglish messages. Built with Python, AI NLP and SQLite by Darshan Satbhai.',
  },
  satbhaiupi: {
    title: 'Satbhai UPI — UPI Payment Simulator | Darshan Satbhai',
    description: 'Satbhai UPI is a Java and SQLite UPI simulator with double-entry ledgers, QR payments and receipts. Built by Darshan Satbhai.',
  },
  spiddy: {
    title: 'SpiddyWeb — Encrypted File Sharing | Darshan Satbhai',
    description: 'SpiddyWeb shares files up to 2GB with a 6-digit PIN and automatic 24-hour deletion. No account needed. Built with Django by Darshan Satbhai.',
  },
  echo: {
    title: 'Echo Music — Ad-Free Android Music Player | Darshan Satbhai',
    description: 'Echo Music is an ad-free Android music player with synced lyrics, offline downloads and custom queues. Built with Flutter by Darshan Satbhai.',
  },
  codedoctor: {
    title: 'CodeDoctor — AI VS Code Error Fixer | Darshan Satbhai',
    description: 'CodeDoctor is a VS Code extension that explains coding errors in plain English and suggests one-click AI fixes. Built by Darshan Satbhai.',
  },
  lazyreadme: {
    title: 'LazyReadme — AI README Generator for VS Code | Darshan Satbhai',
    description: 'LazyReadme generates a complete README.md from any workspace folder using Google Gemini AI, right from the VS Code Explorer. Built by Darshan Satbhai.',
  },
  my3dportfolio: {
    title: 'My 3D Portfolio — React Three Fiber Experience | Darshan Satbhai',
    description: 'An interactive 3D room portfolio with clickable objects, music and lighting controls, built with React Three Fiber and Three.js by Darshan Satbhai.',
  },
  solarsystem: {
    title: 'Solar System Explorer — 3D WebGL Simulation | Darshan Satbhai',
    description: 'Explore planets, moons and spacecraft with guided tours and orbital controls in this Three.js solar system simulation by Darshan Satbhai.',
  },
  urbanrunner: {
    title: 'Urban Runner — 3D Browser Endless Runner Game | Darshan Satbhai',
    description: 'Urban Runner is a 3D endless runner game in the browser with procedural city tracks, coins and physics, built with Three.js and Rapier by Darshan Satbhai.',
  },
};

const PAGE_META = {
  '/': {
    title: 'Darshan Satbhai | Flutter & React Developer — Portfolio',
    description: 'Darshan Satbhai is a Flutter & React developer and B.Sc. IT student from Ahmedabad, India. He builds fast mobile and web apps with Firebase and AI integrations. View projects, resume and contact details.',
  },
  '/about': {
    title: 'About Darshan Satbhai — Flutter & React Developer',
    description: 'Learn about Darshan Satbhai: B.Sc. IT student at Shreyarth University, two-time intern at Praxinfo, and builder of Flutter, React and AI projects from Ahmedabad, India.',
  },
  '/projects': {
    title: 'Projects by Darshan Satbhai — Flutter, React & AI Apps',
    description: 'Explore projects by Darshan Satbhai: WinDeck, MoneyMate AI, Satbhai UPI, SpiddyWeb, Echo Music, CodeDoctor, LazyReadme, Solar System Explorer and Urban Runner.',
  },
  '/contact': {
    title: 'Contact Darshan Satbhai — Hire a Flutter & React Developer',
    description: 'Contact Darshan Satbhai for freelance Flutter apps, React websites and AI integrations. Email darshansatbhai38@gmail.com or send a project inquiry.',
  },
  '/privacy': {
    title: 'Privacy Policy | Darshan Satbhai',
    description: 'Privacy policy for www.daarshannexaa.in — what data the portfolio collects, how contact messages are handled, and how cookies and analytics are used.',
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function getPageMeta(pathname) {
  if (PAGE_META[pathname]) return PAGE_META[pathname];
  const match = pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/i);
  if (match && PROJECT_META[match[1]]) return PROJECT_META[match[1]];
  return null;
}

export function applySeo(pathname) {
  const meta = getPageMeta(pathname);
  const title = meta ? meta.title : 'Page not found | Darshan Satbhai';
  const description = meta ? meta.description : 'The page you are looking for does not exist on Darshan Satbhai\'s portfolio.';
  const url = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''));
  const image = `${SITE_URL}/og-cover.jpg`;

  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[name="robots"]', 'content', meta ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow');
  setMeta('link[rel="canonical"]', 'href', meta ? url : SITE_URL + pathname);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[name="twitter:url"]', 'content', url);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', image);
  const ogType = document.head.querySelector('meta[property="og:type"]');
  if (ogType) ogType.setAttribute('content', pathname.startsWith('/projects/') ? 'article' : 'website');
}
