import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const preview = process.argv[2] === 'dist';
const root = new URL(preview ? '../dist/' : '../', import.meta.url);
const port = Number(process.env.PORT || (preview ? 4174 : 5173));
const base = preview ? '/Personal_Website/' : '/';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.txt': 'text/plain',
};
createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (preview && (url.pathname === '/' || url.pathname === base.slice(0, -1))) {
      response.writeHead(302, { Location: base }).end();
      return;
    }
    const path = url.pathname.slice(base.length) || 'index.html';
    if (
      !url.pathname.startsWith(base) ||
      !/^(index\.html|style\.css|(?:assets|js)\/[\w.\/-]+)$/.test(path)
    )
      throw Error();
    const file = await readFile(new URL(path, root));
    response
      .writeHead(200, {
        'Content-Type': types[extname(path)] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      })
      .end(file);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + port + base));
