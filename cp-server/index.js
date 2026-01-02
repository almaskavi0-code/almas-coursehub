require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const userRoutes = require("./routes/user");
//const authRoutes = require("./routes/auth");
const authRoutes = require("./routes/auth");
const courseRoutes = require("./routes/course");

//const cors = require("cors");



const app = express();
require("./models/Course");
require("./models/User");

// middlewares
app.use(express.json());
app.use(cors());
app.use("/api/user", userRoutes);
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

// test route
app.get("/", (req, res) => {
  res.json({
    message: "Course Platform API is live 🚀",
    time: new Date(),
  });
});

// connect MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
