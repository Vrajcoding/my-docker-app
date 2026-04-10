const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();

// Route to serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Proxy route: Frontend talks to Backend container
app.get('/api/data', async (req, res) => {
    try {
        // 'backend-service' is the name we will give in docker-compose.yml
        const response = await axios.get('http://backend-service:5000/api/data');
        res.json(response.data);
    } catch (err) {
        res.json({ message: "Backend is unreachable" });
    }
});

app.listen(3000, () => console.log('Frontend server running on port 3000'));