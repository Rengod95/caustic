import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app.tsx';
import { installChunkRecovery } from './chunk-recovery.ts';

installChunkRecovery();

const container = document.getElementById('root');
if (!container) throw new Error('index.html has no #root element to mount the docs app on');
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
