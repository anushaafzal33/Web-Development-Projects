const mongoose = require('mongoose');   //library to manage database connection

const mongo_URL = process.env.MONGO_CONN;   //fetching the connection string from env variable

//yaha ham mongo db se connection stablish karenge
mongoose.connect(mongo_URL)
    .then(() => {
        console.log('MongoDB Connected successfully...');
    }).catch((err) => {
        console.log('Error connecting to MongoDB:', err);
    })