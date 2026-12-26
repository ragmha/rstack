import { createServer } from 'node:http';
import { readManual } from './files.js';
import { search } from './search.js';

// Public site, no sign-in.
createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/search') response.end(JSON.stringify(await search(url.searchParams.get('q'))));
  else if (url.pathname === '/manual') response.end(await readManual(url.searchParams.get('lang')));
  else response.writeHead(404).end();
}).listen(8080);
