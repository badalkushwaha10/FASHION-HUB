const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Agar 'uploads' folder nahi hai, toh automatic ban jaye
if (!fs.existsSync('./uploads')){
    fs.mkdirSync('./uploads');
}

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); 
app.use('/uploads', express.static('uploads'));

// Image Upload Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Database Array to store orders temporarily
let orders = [];

// API Endpoint to receive order from front-end
app.post('/api/place-order', upload.single('screenshot'), (req, res) => {
    const { name, phone, address, itemName, price, paymentMethod } = req.body;
    
    let newOrder = {
        orderId: 'FH' + Math.floor(100000 + Math.random() * 900000),
        customerName: name,
        phone: phone,
        address: address,
        item: itemName,
        amount: price,
        paymentMode: paymentMethod,
        date: new Date(),
        status: 'Pending',
        screenshotPath: req.file ? `/uploads/${req.file.filename}` : null
    };

    orders.push(newOrder);
    console.log("New Order Received:", newOrder);

    res.json({
        success: true,
        message: "Order placed successfully!",
        orderId: newOrder.orderId
    });
});

// Admin Route to view all customer orders
app.get('/api/admin/orders', (req, res) => {
    res.json(orders);
});

// Server Start
app.listen(PORT, () => {
    console.log(`🚀 Fashion Hub Server is running at http://localhost:${PORT}`);
});