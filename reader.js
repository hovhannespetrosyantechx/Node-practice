import fs from 'fs'
import readline from 'readline'
import { EventEmitter } from 'events'

let totalRequests = 0
let totalResponseTime = 0
const statusCounts = {};

const emitter = new EventEmitter()

const stream = fs.createReadStream('accesslog.txt')
const rl = readline.createInterface({ input: stream })

emitter.on('error500', (line) => {
  console.log(`[${new Date().toISOString()}] ERROR FOUND: ${line}`)
})

rl.on('line', (line) => {
  const parts = line.split(' ');
  totalRequests += 1;
  const resTime = parseInt(parts[3])
  totalResponseTime += resTime;
  if (!statusCounts[parts[2]]) {
    statusCounts[parts[2]] = 0
  }
  statusCounts[parts[2]] += 1

  if (line.includes('500')) {
    emitter.emit('error500', line)
  }
})

rl.on('close', () => {
  console.log('Total requests:', totalRequests)
  console.log('Average response time:', totalResponseTime / totalRequests, 'ms')
  console.log('Status counts:', statusCounts)
})

