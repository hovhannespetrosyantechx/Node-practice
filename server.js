import http from 'http'
import { readLog } from './reader.js'

async function start() {
  const stats = await readLog()

  const html = `
  <table>
    <tr><td>Total Requests</td><td>${stats.totalRequests}</td></tr>
    <tr><td>Average Response Time</td><td>${stats.totalResponseTime / stats.totalRequests}</td></tr>
    <tr><td>200</td><td>${stats.statusCounts['200']}</td></tr>
    <tr><td>404</td><td>${stats.statusCounts['404']}</td></tr>
    <tr><td>500</td><td>${stats.statusCounts['500']}</td></tr>
  </table>
`
  const server = http.createServer((req, res) => {
    if (req.url === '/'){
      res.writeHead(200, {'content-type': 'text/plain'})
      res.end('server is up')
    }
    if (req.url === '/stats') {
      res.writeHead(200, { 'content-type': 'text/html' })
      res.end(html)
      // console.log('stats')
    }
  })

  server.listen(3000, () => {
    console.log('server is running on port 3000')
  })

}

start()