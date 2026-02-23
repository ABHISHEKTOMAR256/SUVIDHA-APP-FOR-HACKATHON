const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "Registered Successfully" });
});

router.post("/login", async (req, res) => {
    const user = await User.findOne(req.body);
    if (user) res.json({ success: true });
    else res.json({ success: false });
});

module.exports = router;
