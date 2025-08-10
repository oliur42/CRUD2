import mongoose from "mongoose";
export const dbConnect=async()=>{
    try {
        const connect=await mongoose.connect(process.env.MONGH_URL)
        console.log("Database is connected")
    } catch (error) {
        console.log("Data is not connected",error)
    }
}