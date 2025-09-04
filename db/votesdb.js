// models/vote.js
const mongoose = require("mongoose");

// Connect to MongoDB (same DB as candidates)
mongoose.connect('mongodb://localhost:27017/test', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const votesSchema = mongoose.Schema({
    ElectionId: {
        type: String, // or mongoose.Schema.Types.ObjectId if linking to elections
        required: true
    },
    VotersId: {
        type: String,
        required: true
    },
    VotersName: {
        type: String,
        required: true
    },
    Timestamp: {
        type: Date,
        default: Date.now
    }
});

const votesdb = mongoose.model('votes', votesSchema);
module.exports = votesdb;
