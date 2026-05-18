import fs from 'fs';
import readline from 'readline';
import { EventEmitter } from 'events';


export function readLog() {
  return new Promise((resolve, reject) => {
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
      const memory = process.memoryUsage()
      console.log('Memory used:', Math.round(memory.heapUsed / 1024 / 1024), 'MB')
      resolve({ totalRequests, totalResponseTime, statusCounts })
      console.log('Total requests:', totalRequests)
      console.log('Average response time:', totalResponseTime / totalRequests, 'ms')
      console.log('Status counts:', statusCounts)
    })
  })
}
