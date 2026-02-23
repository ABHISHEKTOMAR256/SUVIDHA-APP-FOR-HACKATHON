const mongoose = require("mongoose");

const RequestSchema = new mongoose.Schema({
    userEmail: String,
    department: String,
    message: String,
    status: { type: String, default: "Submitted" },
    receiptId: String
});

module.exports = mongoose.model("Request", RequestSchema);
