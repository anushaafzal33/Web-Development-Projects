const express = require('express');
const router = express.Router();

const todosController = require('../controllers/todos');

// Get all todos
router.get('/', todosController.getTodos);

router.post('/', todosController.createTodo);

router.delete('/', todosController.deleteTodos);

router.put('/:id', todosController.updateTodo);

module.exports = router;