// Eager glob: loads the stylesheet for its side effect without a bare import.
import.meta.glob('./styles.css', { eager: true });
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app.tsx';

const container = document.getElementById('root');
if (!container) throw new Error('index.html has no #root element to mount the docs app on');
createRoot(container).render(<StrictMode><App /></StrictMode>);
