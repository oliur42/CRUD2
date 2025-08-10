import express from "express"
import dotenv from "dotenv"
import { router } from "./routers/dbRouters.js"
import { dbConnect } from "./config/dbConnect.js"
dotenv.config()
const app=express()
const port=process.env.PORT 
app.use(express.json())
app.use("/api/v1",router)
dbConnect()
app.listen(port,()=>{
    console.log(`server is running${port}`)
})