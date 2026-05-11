import fs from "fs";
import { Transform } from "stream";

const readStream = fs.createReadStream('file_to_copy.txt', { encoding: 'utf8', highWaterMark: 1024 });
const writeStream = fs.createWriteStream('coppied_file.txt');

const uppercaseTrancform = new Transform({
  transform(chunk, encoding, callback) {
    const data = chunk.toString().toUpperCase();
    this.push(data)
    callback()
  }
})

let totalByes = 0;

readStream.pipe(uppercaseTrancform).pipe(writeStream)


readStream.on('data', (chunk) => { totalByes += chunk.length; console.log(`processed ${totalByes} bytes`) });
writeStream.on('finish', () => { console.log('done') });
readStream.on('error', () => { console.log('something went wrong') });
writeStream.on('error', () => { console.log('something went wrong') });

