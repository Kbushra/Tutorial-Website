require('dotenv').config();
const mongoose = require('mongoose');

const dbSchema = new mongoose.Schema
({
    _name: { type: String, default: "" },
    _age: { type: Number, default: 0 },
    _pass: { type: String, default: "" }
});

const model = mongoose.model("dat", dbSchema);

module.exports = model;

console.log("Schema created!");