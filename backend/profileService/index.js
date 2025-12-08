const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send({ msg: "Profile Service Running" });
});

// Use Docker Default port if env missing
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log(`Profile Service running on port ${PORT}`);
});
