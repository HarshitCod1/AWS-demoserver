const express = require('express');

const ip = require('ip');

const app = express();

const PORT = 3000;

// GET request
app.get('/ping', (req, res) => {

    res.send('pong');
   
   
});

// Home route
app.get('/', (req, res) => {
    return res.json({
        message: 'Welcome to the Express server!',
        serverAddress: ip.address(),
});
}
)

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});