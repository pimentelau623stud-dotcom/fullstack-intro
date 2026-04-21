const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Compass (Local)
// This creates a database named 'fullstack-intro'
mongoose.connect('mongodb://localhost:27017/fullstack-intro')
    .then(() => console.log("Connected to MongoDB Compass!"))
    .catch(err => console.error("Connection error:", err));

// 2. Define a simple Data Schema
const ItemSchema = new mongoose.Schema({ name: String });
const Item = mongoose.model('Item', ItemSchema);

// 3. API Routes
app.get('/api/message', (req, res) => {
    res.json({ message: "Hello from the Backend Server!" });
});

// Route to save something to MongoDB
app.post('/api/items', async (req, res) => {
    const newItem = new Item({ name: req.body.name });
    await newItem.save();
    res.json({ status: "Item saved to MongoDB!" });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));