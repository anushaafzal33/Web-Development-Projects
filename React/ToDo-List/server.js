const express = require ('express');
const app = express();
const PORT = 5000;

const todosRoutes = require("./routes/todos");

//Middleware
app.use(express.json());
app.use("/todos", todosRoutes);


app.listen(PORT, 'localhost', () =>{
    console.log('My Server is running on port ' + PORT);
});