import express, { response } from "express";
import getGenAiResponse from "../utils/genai.js";

import Thread from "../models/Thread.js";

const router = express.Router();

//test 

router.post("/test",async(req,res)=>{
    try {
        const newThread =new Thread({
            threadId:"xyz",
            title:"test thread"

        })
        const response= await newThread.save();
        res.send(response)
        
    } catch (error) {
        console.log(error);
        res.send("Error creating thread");
        
    }
});
//get all thread
router.get("/thread",async(req,res)=>{
  try {
    const threads = await Thread.find({}).sort({createdAt:-1});
    res.json(threads);
  } catch (error) {
    console.log(error);
    res.status(500).json({success:false,message:"Error getting threads"});
    
  }
})
router.get("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;
    try{
        const thread = await Thread.findOne({threadId});
        if(!thread){
            return res.status(404).json({success:false,message:"Thread not found"});
        }
        res.json(thread.messages);
    }catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Error getting chat"});
    }
})
router.delete("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;
    try{
        const DeleteThread=await Thread.findOneAndDelete({threadId});
        if(!DeleteThread){
            return res.status(404).json({success:false,message:"Thread not found"});
        }
        res.status(200).json({success:true,message:"Thread deleted successfully"});
    }catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Error deleting thread"});
    }
});
router.post("/chat",async(req,res)=>{
    const {threadId,message}=req.body;
    if(!threadId || !message){
        return res.status(400).json({success:false,message:"ThreadId and message are required"});
    }
    try {
        let thread=await Thread.findOne({threadId});
        if(!thread){
            thread=new Thread({
                threadId,
                title:message.substring(0,50),
                messages:[{role:"user",content:message}]
            });
        }else{
            thread.messages.push({role:"user",content:message});
            thread.updatedAt=new Date();
            // await thread.save();
        }
        const assistantResponse=await getGenAiResponse(message);
        thread.messages.push({role:"assistant",content:assistantResponse});
        thread.updatedAt=new Date();
        await thread.save();
        res.json({reply:assistantResponse});
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:"Error getting chat"});
    }
})

export default router