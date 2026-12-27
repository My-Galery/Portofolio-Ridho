import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initializeScrollRestoration } from './hooks/useScrollRestoration.js';
import './styles/index.css';
import './styles/homepage.css';

const initialLocation = initializeScrollRestoration();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App initialLocation={initialLocation} />
  </StrictMode>,
);
