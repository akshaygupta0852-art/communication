const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    rollNo :{
        type: String,
        required: true,
        unique: true
    },
    currStreak :{
        type: Number,
        default: 0
    },
    branch :{
        type: String,
        required: true,
        enum: ['CSE', 'AI', 'MECH', 'CIVIL', 'EX']
    },
    longestStreak :{
        type: Number,
        default: 0
    },
    credits:{
        type: Number,
        default : 0
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student'
    }
},{timestamps: true, _v: false});

const Students = mongoose.model('Students', studentSchema);
module.exports = Students;