import dns from "node:dns";
dns.setServers(["1.1.1.1", "1.0.0.1"]);

import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://todo-mern-app-two.vercel.app"
    ]
}));

app.use(express.json());

app.use(todoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
{
    console.log(`Server running on port ${PORT}`);
});