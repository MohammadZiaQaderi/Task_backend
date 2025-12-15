// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const tasksRouter = require('./routes/tasks'); // Import the tasks routes

// Load environment variables
dotenv.config();

const app = express();
const port = 3001;

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Use the task routes
app.use('/api/tasks', tasksRouter);

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
