import express from "express"
import { createData, deleteDataId, getData, getDataId, updateDataId } from "../controller/dbController.js"
export const router=express.Router()
router.post("/users",createData)
router.get("/users", getData)
router.get("/users/:userName", getDataId)
router.put("/users/:userName", updateDataId)
router.delete("/users/:userName", deleteDataId)