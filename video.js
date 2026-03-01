const express = require('express');
const app = express();
const path = require('path');
app.get('/video', (req, res) => {
    res.sendFile(path.join(__dirname, 'sample.mp4'));
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});