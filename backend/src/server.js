import express from "express";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js"
import messageRoute from "./routes/message.route.js"
import { connectDb } from "./lib/db.js";
import cookieParser from "cookie-parser"
const app = express();

dotenv.config();
const PORT = process.env.PORT || 3000;
app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth/", authRoute)
app.use("/api/messages", messageRoute)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDb()
});