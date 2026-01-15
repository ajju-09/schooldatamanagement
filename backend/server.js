import express from "express";
import dotenv from "dotenv";
import schoolRoute from "./routes/school.route.js";
import studentRoute from "./routes/student.route.js"
import connectDB from "./config/mongoDb.js";
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({
  origin: "http://localhost:5173",
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use("/api/v1/school", schoolRoute);
app.use("/api/v1/student", studentRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
