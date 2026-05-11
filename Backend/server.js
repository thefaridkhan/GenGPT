import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

 const app = express();
 const port =process.env.PORT || 8080

 app.use(cors());
 app.use(express.json());
 app.use("/api",chatRoutes);
 
 app.listen(port,()=>{
  console.log("Server started on port",port);

  ConnectDb();
 });
 const ConnectDb=async()=>{
   try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

   }catch(error){
    console.log(error);
   }
  }
 
