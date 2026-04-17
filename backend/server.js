import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import router from "./routes/productRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const connectDB= async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDb Connected");
    } catch (error) {
        console.error("MongoDb Connection failed:",error.message);
    }
}
connectDB();

app.get("/", (req, res) => {
  res.send("hello World");
});

app.use("/api/products",router)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Started On Port ${PORT}`);
});
