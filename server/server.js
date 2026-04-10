const express = require('express');
const app = express();
const PORT = 5000;

app.get('/api/data', (req, res) => {
    res.json({ message: "Hello from the Node.js Backend!", status: "Connected" });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));