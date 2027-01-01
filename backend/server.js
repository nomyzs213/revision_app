import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import session from "express-session";

import sessionRouter from  "./routes/session.js";
import testRouter from "./routes/test_routes.js";
import moduleRouter from "./routes/module_route.js";
const app = express();
dotenv.config({path: "./.env"});

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        genid: function (){
            return crypto.randomUUID();
        },
        cookie:{
            httpOnly: true,
            secure: false,
            maxAge: 1000 * 60 * 60 * 24 * 30,
            sameSite: 'lax'
        }
    })
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());
app.use(sessionRouter);
app.use(testRouter);
app.use(moduleRouter);

app.listen(Number(process.env.EXPRESS_PORT), process.env.HOST, () => {
    console.log(`serwer wlaczony na porcie ${process.env.EXPRESS_PORT}`)
});
