/** Writes index.html and sitemap.xml from content/. Run: node tools/build.mjs */
import { writeFile } from 'node:fs/promises';
import * as site from '../content/site.mjs';
import * as systems from '../content/systems.mjs';
import { page } from './page.mjs';

const root = new URL('../', import.meta.url);
const content = { ...site, ...systems };

const known = new Set(systems.systems.map((s) => s.id));
for (const item of site.projects.filter((project) => project.system)) {
  if (!known.has(item.system)) throw new Error(`Featured project "${item.title}" points to unknown system "${item.system}".`);
}

await writeFile(new URL('index.html', root), page(content));
await writeFile(
  new URL('sitemap.xml', root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.site.url}/</loc></url>\n</urlset>\n`,
);
console.log('Built index.html and sitemap.xml');
