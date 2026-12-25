// server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8085;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  console.log(`[Mock Server] Request: ${req.method} ${req.url}`);

  // Set standard headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let filePath = '';

  if (pathname === '/course/view.php') {
    filePath = path.join(__dirname, 'mock_course.html');
  } else if (pathname === '/mod/quiz/view.php') {
    if (query.id === '101') {
      filePath = path.join(__dirname, 'mock_quiz_101.html');
    } else if (query.id === '102') {
      filePath = path.join(__dirname, 'mock_quiz_102.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>Quiz Not Found</h1>');
      return;
    }
  } else if (pathname === '/mod/quiz/review.php') {
    if (query.attempt === '1001') {
      filePath = path.join(__dirname, 'mock_review_1001.html');
    } else if (query.attempt === '1002') {
      filePath = path.join(__dirname, 'mock_review_1002.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>Attempt Not Found</h1>');
      return;
    }
  } else if (pathname === '/test_runner.html') {
    filePath = path.join(__dirname, 'test_runner.html');
  } else if (pathname === '/popup.html') {
    filePath = path.join(__dirname, '../extension/popup.html');
  } else if (pathname === '/popup.css') {
    filePath = path.join(__dirname, '../extension/popup.css');
  } else if (pathname === '/popup.js') {
    filePath = path.join(__dirname, '../extension/popup.js');
  } else if (pathname === '/content.js') {
    filePath = path.join(__dirname, '../extension/content.js');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Route Not Found');
    return;
  }

  // Serve the file with proper MIME type
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end(`File not found: ${path.basename(filePath)}`);
      return;
    }

    let contentType = 'text/html; charset=utf-8';
    if (filePath.endsWith('.css')) {
      contentType = 'text/css';
    } else if (filePath.endsWith('.js')) {
      contentType = 'application/javascript';
    }

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Mock Moodle Server running at http://localhost:${PORT}`);
  console.log(`Access the course page at: http://localhost:${PORT}/course/view.php`);
});
