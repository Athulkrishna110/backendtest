const express = require('express');
const dotenv = require('dotenv');

const connectDB = require('./configure/db');

const userRoutes = require('./routes/useRoutes');
const blogRoutes = require('./routes/blogRoutes');

const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();

// Connect MongoDB
connectDB();

// JSON Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Blog API is running',
        data: {}
    });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/blogs', blogRoutes);

// Invalid route
app.use((req, res, next) => {
    const error = new Error('Route not found');
    error.statusCode = 404;
    next(error);
});

// Centralized Error Middleware
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});