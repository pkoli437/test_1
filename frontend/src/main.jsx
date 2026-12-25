import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(<App />);
if (typeof window !== 'undefined' && !window.__botstationWidget) {
  window.__botstationWidget = true;
  var s = document.createElement('script');
  s.src = 'https://thebotstation.com/api/v1/web/97875/widget.js';
  s.setAttribute('data-api', 'https://thebotstation.com');
  s.setAttribute('data-bot', '97875');
  s.setAttribute('data-key', 'chat_KiQKROp5l1WuMHhRLuDoupUn');
  s.defer = true;
  document.body.appendChild(s);
}
if (typeof window !== 'undefined' && !window.__botstationWidget) {
  window.__botstationWidget = true;
  var s = document.createElement('script');
  s.src = 'https://thebotstation.com/api/v1/web/97875/widget.js';
  s.setAttribute('data-api', 'https://thebotstation.com');
  s.setAttribute('data-bot', '97875');
  s.setAttribute('data-key', 'chat_KiQKROp5l1WuMHhRLuDoupUn');
  s.setAttribute('data-name', 'AI_LABS_BOT');
  s.defer = true;
  document.body.appendChild(s);
}
