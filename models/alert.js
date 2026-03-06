const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
    sensorName: { type: String, required: true },
    active: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alert', AlertSchema);
