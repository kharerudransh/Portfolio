// Application entry point: loads global SCSS reset/tokens and mounts App into #root.
// Edit top-level providers or global CSS imports here.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.scss';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
