const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://sangamesh-kaji-portfolio.vercel.app/"
  ],
  credentials: true
}));

app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

// ✅ IMPORTANT CHANGE HERE
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected✅");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.error("Mongo Error:", err);
  });