
const express = require('express');
const app = express();
const port = 3000;

// 1. Custom Middleware Function
// This logs the Request Method, URL, and Timestamp for every request
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} request to: ${req.url}`);
  next(); // Passes control to the next handler
};

// 2. Register the Middleware
app.use(requestLogger);

// 3. Set up EJS (Optional but good for views)
app.set('view engine', 'ejs');

// 4. Routes
app.get('/', (req, res) => {
  res.send('<h1>Home Page</h1><p>Check your terminal to see the middleware log!</p>');
});

app.get('/about', (req, res) => {
  res.send('<h1>About Page</h1>');
});

// 5. Start the Server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
