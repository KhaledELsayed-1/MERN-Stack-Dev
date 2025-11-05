import express from "express";
import dotenv from "dotenv"
import cors from "cors";
import notesRouter from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js"
import ratelimiter from "./middleware/rateLimiter.js"


const app = express();
const PORT = process.env.PORT || 5001;
dotenv.config();

//middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use(ratelimiter);
app.use("/api/notes", notesRouter);


connectDB().then( () => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
