const mongoose = require('mongoose');

const travelSchema = new mongoose.Schema({
    destination: String,
    isVisited: Boolean,
     priority: String
});

const Travel = mongoose.model('Travel', travelSchema);

module.exports = Travel;