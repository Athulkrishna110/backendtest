const Blog = require('../models/blog');

// Create Blog
exports.createBlog = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            const error = new Error('Title and content are required');
            error.statusCode = 400;
            throw error;
        }

        const blog = await Blog.create({
            title,
            content,
            author: req.user._id
        });

        const populatedBlog = await Blog.findById(blog._id)
            .populate('author', 'name email');

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            data: populatedBlog
        });

    } catch (error) {
        next(error);
    }
};

 // Get all Blogs
exports.getAllBlogs = async (req, res, next) => {
    try {
        const blogs = await Blog.find()
            .populate('author', 'name email')
            .populate('comments.user', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: 'Blogs fetched successfully',
            data: blogs
        });

    } catch (error) {
        next(error);
    }
};

// Update Blog
exports.updateBlog = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            const error = new Error('Blog not found');
            error.statusCode = 404;
            throw error;
        }

        if (blog.author.toString() !== req.user._id.toString()) {
            const error = new Error('You are not allowed to update this blog');
            error.statusCode = 401;
            throw error;
        }

        if (title !== undefined) blog.title = title;
        if (content !== undefined) blog.content = content;

        if (!blog.title || !blog.content) {
            const error = new Error('Title and content cannot be empty');
            error.statusCode = 400;
            throw error;
        }

        await blog.save();

        const updatedBlog = await Blog.findById(blog._id)
            .populate('author', 'name email');

        res.status(200).json({
            success: true,
            message: 'Blog updated successfully',
            data: updatedBlog
        });

    } catch (error) {
        next(error);
    }
};

// delete blog

exports.deleteBlog = async (req, res, next) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            const error = new Error('Blog not found');
            error.statusCode = 404;
            throw error;
        }

        if (blog.author.toString() !== req.user._id.toString()) {
            const error = new Error('You are not allowed to delete this blog');
            error.statusCode = 401;
            throw error;
        }

        await blog.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
            data: {}
        });

    } catch (error) {
        next(error);
    }
};


// Add Comment
exports.addComment = async (req, res, next) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            const error = new Error('Comment is required');
            error.statusCode = 400;
            throw error;
        }

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            const error = new Error('Blog not found');
            error.statusCode = 404;
            throw error;
        }

        blog.comments.push({
            user: req.user._id,
            text: text.trim()
        });

        await blog.save();

        const updatedBlog = await Blog.findById(blog._id)
            .populate('author', 'name email')
            .populate('comments.user', 'name email');

        res.status(201).json({
            success: true,
            message: 'Comment added successfully',
            data: updatedBlog
        });

    } catch (error) {
        next(error);
    }
};
