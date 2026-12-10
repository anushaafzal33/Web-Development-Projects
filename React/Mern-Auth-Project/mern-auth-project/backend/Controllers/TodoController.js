const Todo = require('../Models/Todo');   //importing the todo model file
const { redisClient } = require('../config/redis'); // Redis client import kr liya

//create all todos
const createTodo = async (req, res) => {
    const { title } = req.body;
    const userId = req.userId;

    try {
        const newTodo = new Todo({ title, userId });
        await newTodo.save();

        // 🔥 Clear Redis cache for this user
        await redisClient.del(`todos:${userId}`);

        res.status(201).json(newTodo);

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

//fetch all todos
const fetchTodos = async (req, res) => {
    try {

        const userId = req.userId;
        const cacheKey = `todos:${userId}`;

        // 1️⃣ Check Redis first
        const cachedData = await redisClient.get(cacheKey);

        if (cachedData) {
            console.log("Serving from Redis");
            return res.status(200).json({
                message: "ALL TASKS (from cache)",
                success: true,
                data: JSON.parse(cachedData)
            });
        }

        // 2️⃣ If not in Redis, fetch from MongoDB
        const data = await Todo.find({ userId });

        // 3️⃣ Save to Redis for 10 minutes
        await redisClient.setEx(cacheKey, 600, JSON.stringify(data));

        res.status(200).json({
            message: "ALL TASKS..",
            success: true,
            data
        });

    } catch (err) {
        res.status(500).json({
            message: "Failed to get all Tasks",
            success: false,
            error: err.message
        });
    }
};

//update todo
const updateTodosById = async (req, res) => {

    try{
        const id = req.params.id;   //fetching the id from the request parameters
        const body = req.body;   //fetching the updated data from the request body
        const obj = {$set: {...body}};   //creating an object to set the updated data
        await Todo.findByIdAndUpdate(id, obj);   //predefined function to update a todo by id
        await redisClient.del(`todos:${req.userId}`); // 🔥 Clear Redis cache for this user
        res.status(200).json({message: "Task updated successfully :)", success: true});
    }catch(err){
        res.status(500).json({message: "Failed to update Task", success: false, error: err.message});
    }
}

//Delete all todos
const deleteTodosById = async (req, res) => {

    try{
        const id = req.params.id;   //fetching the id from the request parameters
        const body = req.body;   //fetching the updated data from the request body
        await Todo.findByIdAndDelete(id);   //predefined function to delete a todo by id
        await redisClient.del(`todos:${req.userId}`); // 🔥 Clear Redis cache for this user
        res.status(200).json({message: "Task deleted successfully :)", success: true});
    }catch(err){
        res.status(500).json({message: "Failed to delete Task", success: false,error: err.message });
    }
}



module.exports = {
    createTodo,
    fetchTodos,
    updateTodosById,
    deleteTodosById
}