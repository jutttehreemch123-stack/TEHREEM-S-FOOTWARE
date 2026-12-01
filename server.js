const http = require('http');
const fs = require('fs');
const path = require('path');

// --- Tumhare Products ka Data (Backend) ---
const products = [
  { id: 1, name: "Ladies Sandal", price: 1500, image: "sandal.jpg" },
  { id: 2, name: "Gents Peshawari", price: 2500, image: "peshawari.jpg" },
  { id: 3, name: "Kids Shoes", price: 1200, image: "kids.jpg" },
  { id: 4, name: "Heels", price: 2000, image: "heels.jpg" }
];

let orders = [];

const server = http.createServer((req, res) => {
  
  // 1. API: Products bhejna
  if (req.url === '/api/products') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(products));
    return;
  }

  // 2. API: Order lena (Frontend se)
  if (req.url === '/api/order' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const order = JSON.parse(body);
      order.id = orders.length + 1;
      orders.push(order);
      console.log('Naya Order Aaya:', order);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Order mil gaya! Shukriya', orderId: order.id }));
    });
    return;
  }

  // 3. API: Saare Orders dekhna
  if (req.url === '/api/orders') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(orders));
    return;
  }

  // 4. Website ki Files Chalana (Frontend)
  let filePath = path.join(__dirname, req.url === '/' ? 'Tehreem.html' : req.url);
  
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  if (ext === '.css') contentType = 'text/css';
  if (ext === '.js') contentType = 'text/javascript';
  if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
  if (ext === '.png') contentType = 'image/png';
  if (ext === '.json') contentType = 'application/json';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('File nahi mili!');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(3000, () => {
  console.log('Tehreem FootWear Server chal raha hai: http://localhost:3000');
});