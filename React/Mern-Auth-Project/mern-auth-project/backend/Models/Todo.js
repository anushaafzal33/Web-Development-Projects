//const { required } = require("joi");
const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const todoSchema = new Schema({
    userId: {
         type: require('mongoose').Schema.Types.ObjectId,
         ref: 'User',
         required: true
    },
    title: {
        type: String,
        required: true
    },
    isDone: {
        type: Boolean,
        required: false
    },
}, { timestamps: true });

module.exports = mongoose.model("Todo", todoSchema);