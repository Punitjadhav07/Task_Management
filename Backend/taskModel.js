const db = require('./Database');

// Get all tasks
const getAllTasks = (callback) => {
  db.query('SELECT * FROM tasks', callback);
};

// Add new task
const addTask = (task, callback) => {
  db.query('INSERT INTO tasks (title, status) VALUES (?, ?)', [task.title, task.status], callback);
};

// Update task
const updateTask = (id, data, callback) => {
  db.query('UPDATE tasks SET title = ?, status = ? WHERE id = ?', [data.title, data.status, id], callback);
};

// Delete task
const deleteTask = (id, callback) => {
  db.query('DELETE FROM tasks WHERE id = ?', [id], callback);
};

module.exports = { getAllTasks, addTask, updateTask, deleteTask };