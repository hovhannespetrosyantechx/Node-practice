import fs from 'fs'
import readline from 'readline'
import { EventEmitter } from 'events'

const emitter = new EventEmitter()

const stream = fs.createReadStream('accesslog.txt')
const rl = readline.createInterface({input: stream})

emitter.on('error500', (line) => {
  console.log(`[${new Date().toISOString()}] ERROR FOUND: ${line}`)
})

rl.on('line', (line) => {
  if(line.includes('500')){
    emitter.emit('error500', line)
  }
})

rl.on('close', () => {
  console.log('done reading')
})


