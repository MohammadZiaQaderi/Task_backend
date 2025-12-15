// /routes/tasks.js
const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Import the database connection

// GET all tasks
router.get('/', (req, res) => {
  db.query('SELECT * FROM new_task', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// ADD task
router.post('/', (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: 'Task content is required' });
  }

  db.query('INSERT INTO new_task (task_name) VALUES (?)', [task], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const newTask = { id: result.insertId, task };
    res.status(201).json(newTask);
  });
});

// Update task
router.put('/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ error: 'Task content is required' });
  }

  db.query('UPDATE new_task SET task_name = ? WHERE id = ?', [task, taskId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({ id: taskId, task_name: task });
  });
});

// DELETE task
router.delete('/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  db.query('DELETE FROM new_task WHERE id = ?', [taskId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).end();
  });
});

module.exports = router;
