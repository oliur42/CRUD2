import { newSchema } from "../models/dbmodels.js"

export const createData=async(req,res)=>{
    const{userName, mobileNumber, email, password,confirmPassword}=req.body
    try {
        const data=await newSchema.create({userName, mobileNumber, email, password,confirmPassword})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json("createData error",error)
    }
}

export const getData=async(req,res)=>{
    
    try {
        const data=await newSchema.find()
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json("getData error",error)
    }
}

export const getDataId=async(req,res)=>{
    
    try {
        const params=req.params
        const data=await newSchema.findOne({userName:params.userName})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json("getDataId error",error)
    }
}

export const deleteDataId=async(req,res)=>{
    
    try {
        const params=req.params
        const data=await newSchema.deleteOne({userName:params.userName})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json("deleteDataId error",error)
    }
}

export const updateDataId=async(req,res)=>{
    const {userName, mobileNumber, email, password,confirmPassword}=req.body
    try {
        const params=req.params
        const data=await newSchema.findOneAndUpdate({userName:params.userName},{userName, mobileNumber, email, password,confirmPassword},{new:true})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json("updateDataId error",error)
    }
}



