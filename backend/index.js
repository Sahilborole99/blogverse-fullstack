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
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', routes);
app.use('/api', user);

// Server Port
const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});