import { MotionConfig } from 'motion/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { applyInitialTheme } from '../../lib/theme';
import SettingsApp from './App.tsx';
import '../popup/style.css';

applyInitialTheme();

const root = document.getElementById('root');
if (!root) throw new Error('Settings root element is missing');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <SettingsApp />
    </MotionConfig>
  </React.StrictMode>,
);
