import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import ErrorBoundary from './components/ui/ErrorBoundary.jsx';
import './index.css';
createRoot(document.getElementById('root')).render(
  <ErrorBoundary><HelmetProvider><MotionConfig reducedMotion="user"><BrowserRouter><App /></BrowserRouter></MotionConfig></HelmetProvider></ErrorBoundary>
);
