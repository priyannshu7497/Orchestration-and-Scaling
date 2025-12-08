const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || "mongodb://mongodb:27017/helloDB";

mongoose.connect(MONGO_URL)
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log("MongoDB Error:", err));

// REST API Route
app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from Hello Service 🎉" });
});

// Health Check
app.get("/health", (req, res) => {
    res.json({ status: "OK", service: "Hello Service" });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Hello Service running on port ${PORT}`));
