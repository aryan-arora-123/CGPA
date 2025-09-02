import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/students.mjs";
import dotenv from 'dotenv'

dotenv.config()
mongoose.connect(process.env.MONGO_URL)

const app = express();

app.use(cors()); 
app.use(express.json()); 

app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(3000);
