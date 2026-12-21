import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

const app = express();
dotenv.config({path: "./.env"});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());





app.listen(process.env.EXPRESS_PORT, process.env.HOST, () => {
    console.log(`serwer wlaczony na porcie ${process.env.EXPRESS_PORT}`)
});
