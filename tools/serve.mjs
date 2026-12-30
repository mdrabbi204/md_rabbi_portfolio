/** Local preview, including api/contact. Run: node tools/serve.mjs [port] */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { POST } from '../api/contact.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.argv[2] ?? 5173);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain',
};

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (pathname === '/api/contact') {
    if (req.method !== 'POST') return res.writeHead(405).end();
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const answer = await POST(new Request(`http://${req.headers.host}${pathname}`, { method: 'POST', headers: { ...req.headers }, body: Buffer.concat(chunks) }));
    return res.writeHead(answer.status, Object.fromEntries(answer.headers)).end(await answer.text());
  }
  const path = normalize(join(root, decodeURIComponent(pathname === '/' ? '/index.html' : pathname)));
  const allowed = path.startsWith(root.endsWith(sep) ? root : root + sep) && !path.includes(`${sep}.`);
  try {
    if (!allowed) throw new Error('blocked');
    const body = await readFile(path);
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
