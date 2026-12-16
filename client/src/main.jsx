import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router.jsx';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/theme.css';
import './styles/learn.css';
import './styles/roadtrip.css';
import './styles/revision.css';
import './styles/dsa.css';
import './styles/problem.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
