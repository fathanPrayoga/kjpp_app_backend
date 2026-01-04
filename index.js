require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const apiRoutes = require('./routes/api');
const db = require('./config/db'); // Ensure DB connection is initialized

// Middleware
app.use(express.json());

// Main Routes
app.use('/api', apiRoutes);

// Root Check
app.get('/', (req, res) => {
    res.json({
        message: 'Node.js API Service is Running!',
        status: 'Online',
        timestamp: new Date()
    });
});

app.listen(port, () => {
    console.log(`\n[NodeJS] API Server is running on http://localhost:${port}`);
});
