import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import resumeUrl from '../Kesava-Kantipudi-Resume.pdf?url';
import App from './App';
import './index.css';
import './intro.css';
import './sections.css';
import './video.css';

const root = document.getElementById('root');
const portfolio = (
  <React.StrictMode>
    <App resumeUrl={resumeUrl} />
  </React.StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, portfolio);
else createRoot(root).render(portfolio);
