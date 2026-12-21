import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { MyStoreProvider } from './context/Mystore';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MyStoreProvider>
        <App />
      </MyStoreProvider>
    </BrowserRouter>
  </React.StrictMode>
);