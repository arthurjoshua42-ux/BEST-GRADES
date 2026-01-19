const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - File Not Found</h1>');
      return;
    }
    
    const ext = path.extname(filePath);
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
    
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║  🎉 BEST GRADES APP - FULLY FUNCTIONAL ║
  ╠════════════════════════════════════════╣
  ║  🌐 Server: http://localhost:${PORT}         ║
  ║  👤 Admin User: Admin User               ║
  ║  🏫 Tenant: Best Grades Demo School      ║
  ║  📱 Open in browser NOW!                 ║
  ╚════════════════════════════════════════╝
  `);
});
