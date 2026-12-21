import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import App from './App';
import { MyStoreProvider } from './context/Mystore';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <MyStoreProvider>
        <App />
      </MyStoreProvider>
    </BrowserRouter>
    <Analytics />
  </React.StrictMode>
);
