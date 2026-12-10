const express = require("express");
const router = express.Router();
const Todo = require("../Models/Todo");
const jwt = require("jsonwebtoken");
const { createTodo, fetchTodos, updateTodosById, deleteTodosById } = require("../Controllers/TodoController");

//middleware to verify the token
const verifyToken = (req, res, next) => {
    let token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    // FIX: If the string starts with "Bearer ", remove it
    if (token.startsWith("Bearer ")) {
        token = token.split(" ")[1];
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId; 
        next();
    } catch (err) {
        console.error("JWT Error details:", err.message);
        return res.status(401).json({ message: "Invalid token" });
    }
};



// CREATE Todo
router.post('/', verifyToken, createTodo);   //here we are calling the createTodo function from the controller file

// GET All Todos
router.get('/', verifyToken, fetchTodos);   //here we are calling the fetchTodos function from the controller file

// UPDATE Todo
router.put('/:id', verifyToken, updateTodosById);   //here we are calling the updateTodoById function from the controller file

// DELETE Todo
router.delete("/:id", verifyToken, deleteTodosById);   //here we are calling the deleteTodoById function from the controller file

module.exports = router;