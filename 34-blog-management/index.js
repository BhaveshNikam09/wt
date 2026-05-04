const express = require('express');
const path = require('path');
const app = express();
const PORT = 3034;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store
let blogs = [
    {
        id: 1,
        title: 'Introduction to Express.js',
        content: 'Express.js is a fast, unopinionated, minimalist web framework for Node.js. It provides a robust set of features for web and mobile applications.',
        author: 'John Doe',
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        title: 'Building REST APIs',
        content: 'REST stands for Representational State Transfer. It is a software architectural style that was created to guide the design and development of the architecture for the World Wide Web.',
        author: 'Jane Smith',
        createdAt: new Date().toISOString()
    }
];
let currentId = 3;

// API Routes

// 1. Create a blog post
app.post('/api/posts', (req, res) => {
    const { title, content, author } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    const newBlog = {
        id: currentId++,
        title,
        content,
        author: author || 'Anonymous',
        createdAt: new Date().toISOString()
    };

    blogs.push(newBlog);
    res.status(201).json(newBlog);
});

// 2. Read all blog posts
app.get('/api/posts', (req, res) => {
    res.status(200).json(blogs);
});

// 3. Read a specific blog post by ID
app.get('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const blog = blogs.find(b => b.id === id);

    if (!blog) {
        return res.status(404).json({ error: 'Blog post not found' });
    }

    res.status(200).json(blog);
});

// 4. Update a blog post
app.put('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { title, content, author } = req.body;

    const blogIndex = blogs.findIndex(b => b.id === id);

    if (blogIndex === -1) {
        return res.status(404).json({ error: 'Blog post not found' });
    }

    const updatedBlog = {
        ...blogs[blogIndex],
        title: title !== undefined ? title : blogs[blogIndex].title,
        content: content !== undefined ? content : blogs[blogIndex].content,
        author: author !== undefined ? author : blogs[blogIndex].author,
    };

    blogs[blogIndex] = updatedBlog;
    res.status(200).json(updatedBlog);
});

// 5. Delete a blog post
app.delete('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const blogIndex = blogs.findIndex(b => b.id === id);

    if (blogIndex === -1) {
        return res.status(404).json({ error: 'Blog post not found' });
    }

    const deletedBlog = blogs.splice(blogIndex, 1)[0];
    res.status(200).json(deletedBlog);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
