require('dotenv').config();   //Load env variable here

const express = require('express');   //Importing the Express framework
const app = express();   //Express ko initialize kia
const bodyParser = require('body-parser');   //Importing body-parser to handle request bodies(isy server allow krta he jab json formate me request ati hae)
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');  //importing the auth router file
const TodoRouter = require("./Routes/TodoRouter");  //importing the todo router file
const { connectRedis } = require('./config/redis');

require('./Models/db');       //importing the database connection file
connectRedis();

//const PORT = process.env.PORT || 8080;  //fetching the port for the server(environment variable)
const PORT = 8080;
app.get('/', (req, res)=>{
    res.send('Hello from Express server');  //to check server is working correct
})


app.use(cors());  //middleware to handle CORS issues(add corse)
app.use(bodyParser.json());   //middleware to parse/accept JSON request bodies
app.use('/auth', AuthRouter);  //middleware to handle auth routes
app.use("/todos", TodoRouter); //middleware to handle todo routes

app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Server is running on port ${PORT}...`)
})


//CORS:
//with the help of cors everyone is ready to request on server(take a request from anywhere)... 
//if server is on 8080 and request is 3000 to cors will allow the request
