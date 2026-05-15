import fs from 'fs';

const stream = fs.createWriteStream('accesslog.txt');
const methods = ['GET', 'POST']
const statusCode = [200, 404, 500]

for (let i = 0; i < 100000; i++) {
  const resTime = Math.floor(Math.random() * 500)
  const index_1 = Math.floor(Math.random() * methods.length)
  const index_2 = Math.floor(Math.random() * statusCode.length)

  stream.write(`${new Date().toISOString()} ${methods[index_1]} ${statusCode[index_2]} ${resTime}ms\n`);

}
stream.end();

