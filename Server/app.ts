import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import userRoute from "./src/routes/auth.routes";
import { connnectDB } from "./src/DB/config";

dotenv.config({
    quiet: true
});
const app = express();
const PORT = process.env.PORT || 5000;
connnectDB();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))
app.use(cookieParser());
app.use(morgan("dev"))

app.use("/auth", userRoute);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
