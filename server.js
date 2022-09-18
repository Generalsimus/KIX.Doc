const express = require('express');
const path = require('path');
const app = express();
const buildDirectory = path.resolve(__dirname, '/dist/')
app.use(express.static(buildDirectory));

app.get('/*', function (req, res) {
    res.sendFile(path.resolve(buildDirectory, '/dist/index.html'));
});
app.listen(process.env.PORT || 8080);