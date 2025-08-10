import mongoose from "mongoose";
const schema=new mongoose.Schema({
    userName:String,
    mobileNumber:Number,
    email:String,
    password:Number,
    confirmPassword:Number
})
export const newSchema=mongoose.model("newSchema",schema)