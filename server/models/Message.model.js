const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    rollNo: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
});