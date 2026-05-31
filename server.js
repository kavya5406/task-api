const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// middleware
app.use(cors({
  origin: "http://localhost:3000"
}));

app.use(express.json());

// routes
app.use("/api/tasks", taskRoutes);
const authRoutes = require("./routes/authRoutes");

// database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("MongoDB Connected");

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });

})
.catch((err) => console.log(err));
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);