import express from "express";
import dotenv from "dotenv";
import cookieparser from "cookie-parser";




import router from "./routers/auth.route";



dotenv.config();
const PORT=process.env.PORT || 5001;
const app=express();
 
 
app.use(express.json());
app.use(cookieparser());
app.use(
    cors({
        origin:["http://localhost:5173"],
        Credential:true
    })
)
app.listen(PORT,()=>{
    console.log("the server running on the port 5000 ");
    
})