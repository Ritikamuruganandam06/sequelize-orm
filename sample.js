const express = require('express');
const app = express();
const multer = require('multer');
const storage = multer.memoryStorage()
const upload = multer({ storage: storage })
app.get('/', (req, res) => {
    res.send('Hello World');
});
app.post('/upload',upload.array('file', 3),(req,res)=>{
    console.log(req.files);
    res.json(req.files);
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});