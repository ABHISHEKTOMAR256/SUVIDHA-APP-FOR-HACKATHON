const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ===== Connect to MongoDB =====
mongoose.connect("mongodb://127.0.0.1:27017/avengerDB")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection error:", err));

// ===== Create Complaint Schema =====
const complaintSchema = new mongoose.Schema({
    department: String,
    message: String,
    status: String,
    date: String
});

const Complaint = mongoose.model("Complaint", complaintSchema);

// ===== API routes =====

// Get all complaints
app.get("/api/complaints", async (req, res) => {
    const complaints = await Complaint.find();
    res.json(complaints);
});

// Submit a complaint
app.post("/api/complaints", async (req, res) => {
    const newComplaint = new Complaint(req.body);
    await newComplaint.save();
    res.json({ message: "Complaint submitted!" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
