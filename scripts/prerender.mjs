import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getPageMeta, SITE_URL } from '../src/seo.js';

const ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/windeck',
  '/projects/moneymate',
  '/projects/satbhaiupi',
  '/projects/spiddy',
  '/projects/echo',
  '/projects/codedoctor',
  '/projects/lazyreadme',
  '/projects/my3dportfolio',
  '/projects/solarsystem',
  '/projects/urbanrunner',
  '/contact',
  '/privacy',
];

const PROJECT_NAMES = {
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

const FAQS = [
  ['What technologies do you specialize in?', 'I specialize in Flutter for cross-platform mobile development, React/Vite for web applications, Firebase for backend services, and AI-augmented development workflows using LLMs like Gemini and GPT.'],
  ['How long do projects typically take?', 'Timelines vary based on complexity. A standard mobile app takes 4-6 weeks, while simpler web projects can be delivered in 1-2 weeks thanks to my AI-augmented workflow.'],
  ['Do you offer ongoing support?', 'Yes, I provide post-launch support and maintenance packages to ensure your application stays updated, secure, and performs optimally.'],
  ['Can you work with existing codebases?', "Absolutely. I'm experienced in migrating, refactoring, and enhancing existing Flutter and React projects, including database migrations and UI overhauls."],
  ['What is your pricing model?', 'I offer both fixed-price project quotes and hourly/retainer-based arrangements depending on the scope and duration of the engagement.'],
];

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function routeJsonLd(pathname, meta) {
  const url = SITE_URL + (pathname === '/' ? '/' : pathname);
  const graph = [];
  const projectMatch = pathname.match(/^\/projects\/([a-z0-9-]+)$/);

  if (pathname !== '/') {
    const crumbs = [{ name: 'Home', item: `${SITE_URL}/` }];
    if (pathname === '/projects') crumbs.push({ name: 'Projects', item: `${SITE_URL}/projects` });
    else if (projectMatch) {
      crumbs.push({ name: 'Projects', item: `${SITE_URL}/projects` });
      crumbs.push({ name: PROJECT_NAMES[projectMatch[1]] || meta.title, item: url });
    } else if (pathname === '/about') crumbs.push({ name: 'About', item: url });
    else if (pathname === '/contact') crumbs.push({ name: 'Contact', item: url });
    else if (pathname === '/privacy') crumbs.push({ name: 'Privacy Policy', item: url });
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    });
  }

  if (pathname === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/contact#faq`,
      mainEntity: FAQS.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  if (projectMatch) {
    graph.push({
      '@type': 'SoftwareApplication',
      name: PROJECT_NAMES[projectMatch[1]] || meta.title,
      description: meta.description,
      url,
      applicationCategory: 'WebApplication',
      operatingSystem: 'Web',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Darshan Satbhai',
        url: `${SITE_URL}/`,
      },
    });
  }

  if (!graph.length) return '';
  return `<script type="application/ld+json" data-route-jsonld>${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function applyHead(template, pathname, meta, { noindex = false } = {}) {
  const url = SITE_URL + (pathname === '/' ? '/' : pathname);
  let html = template;
  const title = escAttr(meta.title);
  const desc = escAttr(meta.description);
  const image = `${SITE_URL}/og-cover.jpg`;
  const robots = noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const ogType = pathname.startsWith('/projects/') ? 'article' : 'website';

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${desc}$2`);
  html = html.replace(/(<meta name="robots" content=")[^"]*(")/, `$1${robots}$2`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${desc}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${image}$2`);
  html = html.replace(/(<meta property="og:image:secure_url" content=")[^"]*(")/, `$1${image}$2`);
  html = html.replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`);
  html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${desc}$2`);
  html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${image}$2`);
  html = html.replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${ogType}$2`);

  const ld = routeJsonLd(pathname, meta);
  if (ld) html = html.replace('</head>', `  ${ld}\n</head>`);
  return html;
}

function injectApp(template, appHtml) {
  return template.replace(
    /<!--ssr-start-->[\s\S]*?<!--ssr-end-->/,
    () => `<!--ssr-start-->${appHtml}<!--ssr-end-->`
  );
}

const distDir = path.resolve('dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const serverEntry = path.resolve('dist-ssr/entry-server.js');
if (!fs.existsSync(serverEntry)) throw new Error('SSR bundle missing. Run the SSR build first.');
const { render } = await import(`${pathToFileURL(serverEntry).href}?t=${Date.now()}`);

let count = 0;
for (const pathname of ROUTES) {
  const meta = getPageMeta(pathname);
  if (!meta) throw new Error(`Missing meta for ${pathname}`);
  const appHtml = render(pathname);
  let html = injectApp(template, appHtml);
  html = applyHead(html, pathname, meta);
  html = html.replace(/<!--ssr-(start|end)-->/g, '');
  const rel = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`;
  const outFile = path.join(distDir, rel);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerendered ${pathname} -> ${rel} (${(html.length / 1024).toFixed(1)} KB)`);
  count++;
}

// Prerendered 404 page (Vercel serves 404.html with HTTP 404 automatically)
const notFoundMeta = { title: 'Page not found | Darshan Satbhai', description: 'The page you are looking for does not exist on Darshan Satbhai\'s portfolio.' };
const notFoundHtml = applyHead(injectApp(template, render('/__not-found__')), '/404', notFoundMeta, { noindex: true }).replace(/<!--ssr-(start|end)-->/g, '');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
console.log('prerendered 404 -> 404.html');
console.log(`SSR done: ${count} routes + 404`);
