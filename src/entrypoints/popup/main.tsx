import { MotionConfig } from 'motion/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { applyInitialTheme } from '../../lib/theme';
import App from './App.tsx';
import './style.css';

applyInitialTheme();

const root = document.getElementById('root');
if (!root) throw new Error('Popup root element is missing');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
);
