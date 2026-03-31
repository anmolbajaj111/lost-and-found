// Server setup
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/dbConfig');
const itemRoutes = require('./routes/itemRoutes');
const itemController = require('./controllers/itemController');

const app = express();

// Connect to MongoDB
connectDB;

// Middleware to parse JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Use item routes
app.use('/api', itemRoutes);

// setup to run ejs file for itemController
app.set('view engine', 'ejs');
app.set('views', './views'); // Ensure this path is correct

// Route to render lost and found board
app.get('/', itemController.renderHome); 

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
