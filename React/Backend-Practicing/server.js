const express = require("express"); //framework 
const app = express();  //main server

//mini server for routing 
const todosRouter = express.Router(); 

//Todos routes
todosRouter.get("/all-todos", async (req, res) =>{ 
    res.send({isSuccess: true, items :["Making Coffee" , "Practicing Node.js" , "Enjoying the day"]});
});

//Middleware
app.use("/todos", todosRouter);

const PORT = 5000; 

app.listen(PORT, () => console.log (`Server is running on port # ${PORT}`));