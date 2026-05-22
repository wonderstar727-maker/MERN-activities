const h = require('http');
const fs = require('fs');
const server = h.createServer((req, res) => { 
    fs.readFile('index.html', (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Error loading the html file\n');
            return;
        }
         res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end(data);
    });
    
    
});

server.listen(5000, () => {
    console.log('Server running at http://localhost:5000/');
});