import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Yazı tipleri sitenin kendi sunucusundan yüklenir (Google Fonts'a bağlantı ve IP aktarımı yok).
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import './index.css';
import App from './App.tsx';
import { RoutePage } from './pages/RoutePage.tsx';
import { matchRoute } from './pages/routes.ts';

const page = matchRoute(window.location.pathname);

createRoot(document.getElementById('root')!).render(
  <StrictMode>{page ? <RoutePage page={page} /> : <App />}</StrictMode>,
);
