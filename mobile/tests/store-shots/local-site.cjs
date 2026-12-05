// Serve the matching production build only on this runner's loopback address.
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const host = 'www.kakomon-ai.jp';
const tls = process.env.STORE_TLS_DIR;
let handler;
const server = https.createServer({cert:fs.readFileSync(path.join(tls,'site.crt')),key:fs.readFileSync(path.join(tls,'site.key'))}, (req,res) => {
  if (req.headers.host !== host) { res.writeHead(404).end(); return; }
  if (!handler) { res.writeHead(503).end(); return; }
  handler(req,res);
});
server.on('error', error => { console.error(error.message); process.exit(1); });
server.listen(443,'127.0.0.1',async () => {
  process.setgroups([]);
  process.setgid(Number(process.env.SUDO_GID));
  process.setuid(Number(process.env.SUDO_UID));
  if (!process.getuid()) throw Error('Expected unprivileged site runner');
  const app = require('next')({dev:false,hostname:host,port:443});
  await app.prepare();
  handler=app.getRequestHandler();
});
