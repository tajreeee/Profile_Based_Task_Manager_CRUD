const express = require('express');
const router = express.Router();
const { getTasks, createNewTask, updateExistingTask, deleteExistingTask } = require('../controllers/taskController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.get('/', getTasks);
router.post('/', createNewTask);
router.put('/:id', updateExistingTask);
router.delete('/:id', deleteExistingTask);

module.exports = router;
