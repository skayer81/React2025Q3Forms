import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App/App';

const root = document.createElement('div');
root.classList.add('root');
document.body.appendChild(root);

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
