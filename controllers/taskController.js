const {
    createTask, getTasksByUser, findTaskById,
    updateTask, deleteTask, searchTasks
} = require('../models/taskModel');

const getTasks = async (req, res) => {
    const { status, search } = req.query;
    try {
        let tasks = await getTasksByUser(req.user.id);

        if (search) tasks = await searchTasks(search, req.user.id);
        if (status) tasks = tasks.filter(t => t.status === status);

        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createNewTask = async (req, res) => {
    const { title, description, status } = req.body;
    if (!title || !status) return res.status(400).json({ message: 'Title and status required' });

    try {
        const result = await createTask(title, description, status, req.user.id);
        res.status(201).json({ message: 'Task created', id: result.insertId });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateExistingTask = async (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;

    try {
        const task = await findTaskById(id);
        if (!task || task.user_id !== req.user.id) return res.status(404).json({ message: 'Task not found or unauthorized' });

        await updateTask(id, title || task.title, description || task.description, status || task.status);
        res.json({ message: 'Task updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteExistingTask = async (req, res) => {
    const { id } = req.params;

    try {
        const task = await findTaskById(id);
        if (!task || task.user_id !== req.user.id) return res.status(404).json({ message: 'Task not found or unauthorized' });

        await deleteTask(id);
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getTasks, createNewTask, updateExistingTask, deleteExistingTask };
