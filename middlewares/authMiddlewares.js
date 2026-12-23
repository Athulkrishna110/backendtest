const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const error = new Error('Not authorized. Token required');
            error.statusCode = 401;
            throw error;
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 401;
            throw error;
        }

        req.user = user;

        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError') {
            error.statusCode = 401;
            error.message = 'Invalid or expired token';
        }

        next(error);
    }
};

module.exports = protect;