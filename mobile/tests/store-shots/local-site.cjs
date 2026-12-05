// Serve the matching production build only on this runner's loopback address.
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const next = require('next');
const host = 'www.kakomon-ai.jp';
const app = next({dev:false,hostname:host,port:443});
app.prepare().then(() => {
  const tls = process.env.STORE_TLS_DIR;
  const handler = app.getRequestHandler();
  https.createServer({cert:fs.readFileSync(path.join(tls,'site.crt')),key:fs.readFileSync(path.join(tls,'site.key'))},
    (req,res) => {
      if (req.headers.host !== host) { res.writeHead(404).end(); return; }
      handler(req,res);
    }).listen(443,'127.0.0.1');
});
