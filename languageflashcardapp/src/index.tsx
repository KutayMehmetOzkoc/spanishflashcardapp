import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // App.tsx dosyasını buradan çekiyoruz

// HTML'deki id="root" olan alanı buluyoruz
const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      {/* App bileşenini burada çağırıyoruz, böylece "unused" uyarısı almazsın */}
      <App />
    </React.StrictMode>
  );
}