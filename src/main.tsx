import { createRoot } from 'react-dom/client'
import App, { preloadRoute } from './App.tsx'
import './index.css'

const start = () => createRoot(document.getElementById("root")!).render(<App />);

// The HTML already holds this page's content. Load the page's code first, so
// React replaces it with the same thing rather than a loading placeholder.
preloadRoute(window.location.pathname).then(start, start);
