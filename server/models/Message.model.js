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
    },
    time : {
        type : String,
        required : true,
        default : Date.now()
    }
});
const MessagesSchema = mongoose.model('Messages', messageSchema);
module.exports = MessagesSchema;