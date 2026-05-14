const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/tasks", taskRoutes);

// connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
  });

})
.catch(err => console.log(err));
console.log(process.env.MONGO_URI);