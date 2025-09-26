// const express = require('express');
// const app = express();
// const port = 3000;

// app.get('/', (req, res) => {
//     res.send('Welcome to my project server!');
// });

// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`);
// });


// const express = require('express');
// const path = require('path');
// const app = express();
// const port = 3000;

// // Serve static files (HTML, CSS, images) from this folder
// app.use(express.static(__dirname));

// // Default route
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'project.html'));
// });

// // Start server
// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`);
// });

// const express = require('express');
// const app = express();
// const port = 3000;

// app.use(express.json());

// let cart = [
//     { name: 'Pizza Margherita', price: 8 },
//     { name: 'Veg Burger', price: 5 }
// ]; // Example cart data

// app.get('/cart', (req, res) => {
//     res.json(cart);
// });

// app.post('/remove-from-cart', (req, res) => {
//     const { name } = req.body;
//     cart = cart.filter(item => item.name !== name);
//     res.json({ message: `${name} removed from cart`, cart });
// });

// app.listen(port, () => {
//     console.log(`Server running on http://localhost:${port}`);
// });


const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve all static files from HTML folder
app.use(express.static(path.join(__dirname)));

// Route for root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'project.html'));
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
