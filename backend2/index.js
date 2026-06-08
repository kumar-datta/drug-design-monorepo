const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

// Enable CORS
app.use(cors());
app.use(express.json());

// Proxy route to FastAPI backend
app.post('/api/predict', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8000/predict/vit', req.body);
        res.json(response.data);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));