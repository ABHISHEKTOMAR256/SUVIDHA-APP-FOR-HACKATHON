const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

router.post("/submit", async (req, res) => {
    const receiptId = "SUVIDHA-" + Math.floor(Math.random() * 100000);
    const newRequest = new Request({ ...req.body, receiptId });
    await newRequest.save();
    res.json({ receiptId });
});

router.get("/:email", async (req, res) => {
    const requests = await Request.find({ userEmail: req.params.email });
    res.json(requests);
});

module.exports = router;
