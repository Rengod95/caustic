import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app.tsx';
import { installChunkRecovery } from './chunk-recovery.ts';
import { BASE_URL, parsePath, pathFor, redirectLegacyHash } from './router.ts';

installChunkRecovery();
redirectLegacyHash();

const container = document.getElementById('root');
if (!container) throw new Error('index.html has no #root element to mount the docs app on');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const ssrRoute = container.getAttribute('data-ssr-route');
const currentPath = pathFor(parsePath(window.location.pathname)).slice(BASE_URL.length);

if (container.hasChildNodes() && ssrRoute === currentPath) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
