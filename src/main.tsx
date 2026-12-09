import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/system.css';
import './styles/motion.css';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/base.css';

const container = document.body;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// o build pré-renderiza o HTML (scripts/prerender.mjs); o dev monta no body vazio
if (container.querySelector('main')) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
