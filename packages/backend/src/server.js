const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const sequelize = require('./config/database');
const productRoutes = require('./routes/productRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins explicitly for development
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/products', productRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Product Inventory API is running (MySQL)' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
});

// Connect to MySQL and sync models, then start server
const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    const mysql = require('mysql2/promise');
    // First, connect to MySQL without specifying a database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });
    
    // Create database if it does not exist
    const dbName = process.env.DB_NAME || 'product_inventory';
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    await connection.end();
    
    // Now authenticate with Sequelize, which has the database specified
    await sequelize.authenticate();
    console.log('✅ MySQL connection established successfully.');
    // sync: creates the table if it does not exist (alter: true updates columns safely)
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced — "products" table ready.');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Unable to connect to the database or start server:', err.message);
    process.exit(1);
  }
};

start();

module.exports = app;
