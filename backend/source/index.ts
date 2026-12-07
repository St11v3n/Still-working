import "dotenv/config";
import express from "express";
import cors from "cors";
import {sync} from "./db.ts"
import appRoutes from "./routes/appRoutes.ts";
import cookieParser from "cookie-parser"
// sync -db
//approutes

const port = process.env.PORT;
const host = "localhost";

const app = express();
const frontendURL = "https://localhost:8080" //-process.env.FRONTEND_URL

if (!process.env.JWT_SECRET || !frontendURL){
    throw new Error ("Codemonkey, yes, you, configure meee, I am missing my secret!!!! and front end address!!!!")
}

app.use(cors({
    origin: frontendURL,
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
appRoutes(app)
//check jwt


app.use((req, res, next) =>{
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)){
        return next()
    }
    const origin = req.get("Origin")
    next();
})

app.listen(port, async() => {
    if (process.env.SYNC === "TRUE") {
        await sync()
        console.log("sync is true")
    }
    console.log(`api jookseb aadressil http://${host}:${port}`)
})