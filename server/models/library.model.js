const mongoose = require('mongoose');

const librarySchema = new mongoose.Schema({
    fileName: { type: String, required: true },
    title: { type: String, required: true },
    url: { type: String, required: true },
    pages: { type: Number, required: true },
    description: { type: String, required: true },
},{
    _versionKey: false
});

const Library = mongoose.model('Library', librarySchema);
module.exports = Library;