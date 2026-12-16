// Runs after `vite build`: renders the app to HTML and writes it into
// dist/index.html so the page content is in the HTML file itself.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const indexPath = path.join(distDir, 'index.html');
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(indexPath, 'utf8');
if (!template.includes(placeholder)) {
    throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

fs.writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${render()}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log('prerender: wrote full page HTML to dist/index.html');
