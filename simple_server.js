import http from 'http';

const server = http.createServer((req, res)=>{
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World')
  console.log('server up and running');
})

server.listen(3001);