import express from "express";
import { addproduct, deleteproduct, getAllProduct } from "../contoller/productContoller.js";


const router=express.Router();
router.post("/",addproduct);
router.get("/",getAllProduct);
router.delete("/delete/:id",deleteproduct);

export default router;