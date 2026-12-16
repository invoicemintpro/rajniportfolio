import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time by scripts/prerender.js to put the full page HTML into
// dist/index.html, so crawlers and AI tools can read it without running JavaScript.
export function render() {
    return renderToString(<App />);
}
