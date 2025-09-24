import express from 'express' ;
import mongoose from 'mongoose';
import taskRoute from './routers/taskRoutes.js';
import { connectDB } from './config/db.js';
import cors from 'cors'
import dotenv  from "dotenv"
import path from 'path'



dotenv.config()
const app = express();



const PORT = process.env.PORT
const _dirname = path.resolve()

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("http:localhost:", PORT)
    })
})




app.use(express.json())

app.use("/api/tasks", taskRoute)

if(process.env.NODE_ENV !== "production"){
    app.use(cors())
}

if(process.env.NODE_ENV=== "production"){
    app.use(express.static(path.join(_dirname , "../frontend/dist")))

    app.get("*" , (req , res) => {
        res.sendFile(path.join(_dirname , "../frontend/dist/index.html"))
    })
}