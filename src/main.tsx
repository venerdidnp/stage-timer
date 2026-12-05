import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ProjectorView } from './components/ProjectorView';
import { PROJECTOR_HASH } from './constants';
import './index.css';

const isProjector = window.location.hash.replace(/^#/, '') === PROJECTOR_HASH;

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isProjector ? <ProjectorView /> : <App />}</StrictMode>,
);
