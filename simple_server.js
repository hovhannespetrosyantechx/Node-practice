import http from 'http';

const todos = [{ id: 1, task: 'learn js' }, { id: 2, task: 'learn react' }, { id: 3, task: 'learn node' }];

const server = http.createServer((req, res) => {
  console.log('server up and running');
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Homepage')
  }
  else if (req.url === '/todos' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json'});
    res.end(JSON.stringify(todos))
  }
  else if (req.url === '/todos' && req.method === 'POST'){
    res.writeHead(200, { 'Content-Type': 'application/json'});
    let body = '';
    req.on('data', chunk => { body += chunk })
    req.on('end', () => {
      const parsed = JSON.parse(body)
      res.end('POST received')
    })
    
  }
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('error 404')
  }
})

server.listen(3001);