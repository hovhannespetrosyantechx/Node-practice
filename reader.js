import fs from 'fs'

const stream = fs.createReadStream('accesslog.txt')

stream.on('data', (chunk) => {
  console.log('got a chunk of size:', chunk.length)
})

stream.on('end', () => {
  console.log('done reading')
})
