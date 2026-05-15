import fs from 'fs'
import readline from 'readline'

const stream = fs.createReadStream('accesslog.txt')

const rl = readline.createInterface({input: stream})

rl.on('line', (line) => {
  if(line.includes('500')){
    console.log(`ERROR FOUND: ${line}`)
  }
})

rl.on('close', () => {
  console.log('done reading')
})
