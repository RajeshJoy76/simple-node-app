const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Azure Container App is running successfully!');
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`Application listening on port ${PORT}`);
});