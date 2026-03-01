const express = require('express');
const path = require('path');

const app = express();

app.get('/download', (req, res) => {
    const filePath = path.join(__dirname, 'ritika.pdf');
    res.sendFile(filePath);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});