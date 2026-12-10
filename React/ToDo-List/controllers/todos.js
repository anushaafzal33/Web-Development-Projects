const todos = [
    { id: 1, task: "Eating Maggie" },
    { id: 2, task: "Watching Movie" }
];

// Get all todos
module.exports.getTodos = (req, res) => {
    console.log('GET /todos called');
    res.send({
        isSuccess: true, 
        data: todos 
    });
};

// Create a new todo
module.exports.createTodo = (req, res) => {
    const todoId = todos.length + 1;
    const todo = { id: todoId, ...req.body }
    todos.push(todo);
    res.send({
        isSuccess: true, 
        message: "Todo created successfully"
     });
};

// Delete all todos
module.exports.deleteTodos = (req, res) => {
    if(todos.length === 0) {
        return res.send({
            isSuccess: false,
            message: "No todos to delete",
        });
    }
    todos.length = 0; // it Clear the array
    res.send({
        isSuccess: true,
        message: "All todos deleted successfully",
    });
};

//put method to update a todo
module.exports.updateTodo = (req, res) => {
    console.log('PUT called with id:', req.params.id, 'body:', req.body);
    const id = parseInt(req.params.id);

    let found = false;

    todos.forEach(todo => {
        if (todo.id == id) {
            todo.task = req.body.task;
            found = true;
        }
    });

    if (!found) {
        console.log('Todo not found');
        return res.send({
            isSuccess: false,
            message: "Todo not found"
        });
    }
    console.log('Todo updated');
    res.send({
        isSuccess: true,
        message: "Todo updated successfully"
    });
};
