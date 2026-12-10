import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './index.css';

/**
 * Application Entry Point
 * -----------------------
 * Mounts the React tree into `<div id="root">` inside `index.html`.
 *
 * `<BrowserRouter>` wraps `<App />` at the top level so that every component
 * (including `App`, `Navbar`, `ScrollToTop`, and route pages) can use React
 * Router hooks (`useLocation`, `useNavigate`, `useParams`) and `<Link>` tags.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
