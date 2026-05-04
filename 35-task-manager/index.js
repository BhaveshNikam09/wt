const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3035;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let tasks = [
    { id: 1, text: 'Learn Express.js', completed: false },
    { id: 2, text: 'Build a Task Manager API', completed: false }
];
let nextId = 3;

// 2. Retrieve all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// 1. Create API routes for adding tasks
app.post('/tasks', (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Task text is required' });
    }
    
    const newTask = {
        id: nextId++,
        text,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// 3. Update task status (completed or pending)
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const { completed } = req.body;

    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (typeof completed !== 'undefined') {
        task.completed = completed;
    }

    res.json(task);
});

// 4. Delete tasks when completed
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (!tasks[taskIndex].completed) {
        return res.status(400).json({ error: 'Can only delete completed tasks' });
    }

    tasks.splice(taskIndex, 1);
    res.json({ message: 'Task deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
