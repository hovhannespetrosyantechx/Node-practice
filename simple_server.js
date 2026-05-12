import http from 'http';
import fs from 'fs';
import { URLSearchParams } from 'url';

let todos = [
    { id: 1, task: 'Learn how HTTP works' },
    { id: 2, task: 'Master Node.js modules' }
];

const server = http.createServer((req, res) => {
    const { method, url } = req;

    if (url === '/' && method === 'GET') {
        fs.readFile('./index.html', 'utf8', (err, htmlContent) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error loading index.html');
            }

            const listHtml = todos.map(item => `<li>${item.task}</li>`).join('');

            const finalHtml = htmlContent.replace('<!-- TODO_LIST_HERE -->', listHtml);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(finalHtml);
        });
    }

    else if (url === '/todos' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(todos));
    }

    else if (url === '/todos' && method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });

        req.on('end', () => {
            const params = new URLSearchParams(body);
            const newTask = params.get('task');

            if (newTask) {
                todos.push({ id: Date.now(), task: newTask });
            }

            res.writeHead(302, { 'Location': '/' });
            res.end();
        });
    }

    else {
        res.writeHead(404);
        res.end('Page Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
