import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use(todoRoutes);

app.listen(3000, () =>
{
    console.log("Server running on port 3000");
});