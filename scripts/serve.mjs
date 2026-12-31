// Serves out/ on this machine only, under the same path GitHub Pages will use.
import { createReadStream } from 'node:fs';
import { readFile, realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const { basePath } = createRequire(import.meta.url)('../content/site.ts');
const port = Number(process.argv[2] ?? 4173);
const root = await realpath(process.argv[3] ?? 'out');
const mount = `${basePath}/`;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
};
const compressible = new Set(['.html', '.css', '.js', '.mjs', '.xml', '.txt', '.svg', '.vtt']);

async function serve(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405).end();
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (`${pathname}/` === mount) return response.writeHead(301, { Location: mount }).end();
  let file = null;
  if (pathname.startsWith(mount)) {
    const relative = pathname.slice(mount.length) + (pathname.endsWith('/') ? 'index.html' : '');
    file = await realpath(path.resolve(root, relative)).catch(() => null);
    if (file && !(file.startsWith(root + path.sep) && (await stat(file)).isFile())) file = null;
  }
  const status = file ? 200 : 404;
  file ??= path.join(root, '404.html');
  const extension = path.extname(file);
  const headers = {
    'Content-Type': types[extension] ?? 'application/octet-stream',
    // GitHub Pages applies the same ten-minute lifetime to every file.
    'Cache-Control': 'max-age=600',
  };
  if (compressible.has(extension) && /\bgzip\b/.test(request.headers['accept-encoding'] ?? '')) {
    const body = gzipSync(await readFile(file));
    response.writeHead(status, {
      ...headers,
      'Content-Encoding': 'gzip',
      'Content-Length': body.length,
      Vary: 'Accept-Encoding',
    });
    return response.end(request.method === 'HEAD' ? undefined : body);
  }
  const { size } = await stat(file);
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '');
  const start = range ? Number(range[1]) : 0;
  const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (range && start >= size)
    return response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end();
  response.writeHead(range ? 206 : status, {
    ...headers,
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
    ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
  });
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(file, { start, end });
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

createServer((request, response) => {
  serve(request, response).catch(() => response.writeHead(400).end());
}).listen(port, '127.0.0.1', () => {
  console.log(`Private preview: http://127.0.0.1:${port}${mount}`);
});
