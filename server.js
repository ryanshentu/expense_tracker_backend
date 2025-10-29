// Import the libraries
const express = require('express');
const cors = require('cors');

// Create an express app
const app = express();
const port = 5000;

// Use CORS (allows your frontend to talk to this server)
app.use(cors());

// A "route" - a URL that the server will respond to
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from your backend!' });
});

// Start the server and listen for requests
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});