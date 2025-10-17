// server.js
const express = require('express');
const cors = require('cors');
const http = require('http');
const os = require('os');
const productRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// HTTP module to log every request
const server = http.createServer((req, res) => {
  console.log(`Request: ${req.method} ${req.url}`);
  app(req, res); // pass control to Express app
});

// Routes
app.use('/products', productRoutes);

// OS module to print system info
console.log('=== System Info ===');
console.log(`Platform: ${os.platform()}`);
console.log(`CPU Cores: ${os.cpus().length}`);
console.log(`Architecture: ${os.arch()}`);
console.log('===================');

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
