import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import routes from './routes/route.js';
import user from './routes/user.js';
import { connectDB } from './database/db.js';

dotenv.config();

const app = express();

// Database Connection
connectDB();

// CORS Configuration
const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Backend Status
app.get('/', (req, res) => {
    res.send('BlogVerse Backend is running successfully!');
});

// API Routes
app.use('/api', routes);
app.use('/api', user);

// Server Port
const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});