import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const rootEl = document.getElementById('root');
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Dev and fallback pages contain #seo-fallback; production SSR pages hydrate.
if (rootEl.querySelector('#seo-fallback') || !rootEl.firstElementChild) {
  createRoot(rootEl).render(tree);
} else {
  hydrateRoot(rootEl, tree);
}
