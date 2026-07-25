const http = require('http');

const data = JSON.stringify({
  name: 'TechCrunch',
  url: 'https://techcrunch.com',
  rssUrl: 'https://techcrunch.com/feed/',
  credibility: 0.9,
  popularity: 0.95
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/sources',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('Response:', body);
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
});

req.write(data);
req.end();
