const db = require('./db');

const createTask = async (title, description, status, user_id) => {
    const [result] = await db.query(
        'INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)',
        [title, description, status, user_id]
    );
    return result;
};

const getTasksByUser = async (user_id) => {
    const [rows] = await db.query('SELECT * FROM tasks WHERE user_id = ?', [user_id]);
    return rows;
};

const getAllTasks = async () => {
    const [rows] = await db.query('SELECT * FROM tasks');
    return rows;
};

const findTaskById = async (id) => {
    const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return rows[0];
};

const updateTask = async (id, title, description, status) => {
    const [result] = await db.query(
        'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
        [title, description, status, id]
    );
    return result;
};

const deleteTask = async (id) => {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result;
};

const searchTasks = async (keyword, user_id) => {
    const [rows] = await db.query(
        'SELECT * FROM tasks WHERE user_id = ? AND (title LIKE ? OR description LIKE ?)',
        [user_id, `%${keyword}%`, `%${keyword}%`]
    );
    return rows;
};

module.exports = {
    createTask,
    getTasksByUser,
    getAllTasks,
    findTaskById,
    updateTask,
    deleteTask,
    searchTasks
};
