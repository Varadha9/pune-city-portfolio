import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './index.css';
import './project-archive.css';
import ProjectArchive from './components/ProjectArchive';

const root = createRoot(document.getElementById('root'));
// Commit the first scene before the browser captures an incoming page transition.
flushSync(() => root.render(<StrictMode><ProjectArchive /></StrictMode>));
