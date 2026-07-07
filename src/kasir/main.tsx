import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import KasirApp from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KasirApp />
  </StrictMode>,
);
