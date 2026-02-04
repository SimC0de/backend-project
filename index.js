const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({ message: 'This will restart'});
});

app.listen(port, () => {
    console.log('Server is running on http://localhost:3000');
});