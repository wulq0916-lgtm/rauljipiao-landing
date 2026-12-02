// Uppcoder's Express runtime starts index.js and listens on APP_PORT.
const express = require('express');
const path = require('path');
const app = express();
app.get('/health', (req, res) => res.send('ok'));
app.use(express.static(path.join(__dirname), { index: 'index.html', dotfiles: 'ignore' }));
const port = process.env.APP_PORT || process.env.PORT || 8000;
app.listen(port, () => console.log('landing listening on ' + port));
