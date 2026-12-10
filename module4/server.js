const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<html><body style="background-color: white; color: red; font-size: 60px;">Hello from my first Node.js HTTP server!</body></html>');
});

server.listen(3000, 'localhost', () => {
  console.log('Server running at http://localhost:3000/');
});