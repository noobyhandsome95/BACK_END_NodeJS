const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:{
        type : String,
        required: true,
        min_length: 6,
        max_length: 20,
        unique: true,
    },
    email:{
        type : String,
        required: true,
        min_length: 10,
        max_length: 40,
        unique: true,
    },
    password:{
        type: String,
        required: true,
        min_length: 6,
    },
    admin:{
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);