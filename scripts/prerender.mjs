import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

async function prerender() {
  const template = fs.readFileSync(indexPath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntry).href);
  const appHtml = render();

  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (html === template) {
    throw new Error('Failed to inject pre-rendered HTML into <div id="root"></div>');
  }

  fs.writeFileSync(indexPath, html, 'utf-8');
  console.log(`Pre-rendered ${appHtml.length} bytes of HTML into dist/index.html`);
}

prerender();
