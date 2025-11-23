import mongoose from "mongoose";

export const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(process.env.MONGO_URL);
        console.log(`mongoose running on:${conn.connection.host}`);

    }
    catch(err){
        console.log("fail to connect:->>>",err)
    }
}