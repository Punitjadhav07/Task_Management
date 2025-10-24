const Task = require('./taskModel');

const getTasks = (req, res) => {
  Task.getAllTasks((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const createTask = (req, res) => {
  const { title, status } = req.body;
  Task.addTask({ title, status }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, title, status });
  });
};

const editTask = (req, res) => {
  const { id } = req.params;
  const { title, status } = req.body;
  Task.updateTask(id, { title, status }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Task updated successfully' });
  });
};

const removeTask = (req, res) => {
  const { id } = req.params;
  Task.deleteTask(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '🗑️ Task deleted successfully' });
  });
};

module.exports = { getTasks, createTask, editTask, removeTask };