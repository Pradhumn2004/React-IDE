const express = require('express');
const cors = require('cors');
const mongoose = require('mongodb');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/chiperstudio';

async function connectToMongo() {
    try {
        const client = await MongoClient.connect(uri, {
            serverSelectionTimeoutMS: 5000, // 5 second timeout
            connectTimeoutMS: 10000, // 10 second timeout
            socketTimeoutMS: 45000, // 45 second timeout
            maxPoolSize: 50,
            retryWrites: true,
        });
        
        // Test the connection
        await client.db().command({ ping: 1 });
        console.log('Connected to MongoDB successfully');
        return client.db();
    } catch (error) {
        if (error.name === 'MongoServerSelectionError') {
            console.error('Error: Could not connect to MongoDB. Please make sure MongoDB is installed and running.');
            console.error('Installation steps:');
            console.error('1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community');
            console.error('2. Run the installer (select "Complete" installation)');
            console.error('3. Make sure "Install MongoDB as a Service" is checked');
            console.error('4. After installation, the MongoDB service should start automatically');
        } else {
            console.error('MongoDB Error:', error);
        }
        throw error;
    }
}

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to ChiperStudio API' });
});

// Start server
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    // Try to connect to MongoDB
    connectToMongo()
        .then(db => {
            global.db = db; // Make the database connection available globally
            console.log('MongoDB connected successfully');
        })
        .catch(error => {
            console.warn('Warning: Could not connect to MongoDB:', error.message);
            console.log('Server will continue running without MongoDB connection');
        });
});