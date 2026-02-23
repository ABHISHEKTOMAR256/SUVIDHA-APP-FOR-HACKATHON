const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/suvidha");

mongoose.connection.once("open", () => {
    console.log("MongoDB Connected Successfully");
});

mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
});
