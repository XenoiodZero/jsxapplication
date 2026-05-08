import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { storage, setCurrentArtifact, getTotalStorageSize } from './lib/storage';
import './styles.css';

declare global {
  interface Window {
    storage: typeof storage;
    __artifactShelf: {
      setCurrentArtifact: typeof setCurrentArtifact;
      getTotalStorageSize: typeof getTotalStorageSize;
    };
  }
}

window.storage = storage;
window.__artifactShelf = { setCurrentArtifact, getTotalStorageSize };

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
