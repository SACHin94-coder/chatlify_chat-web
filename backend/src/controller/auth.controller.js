import bcrypt from "bcrypt";
import user from "../models/user.model";
 
import {signup,login,logout,info,updateProfile} from "../routers/auth.route"


export const signup=async(req,res)=>{
    const{fullname,email,password}=req.body;
    try{
        if(!fullname || !email || !password){
        return res.status(400).json({message:"filled all"
        });
        }
        const User=await user.findOne({email});
        if(user){
            return res.status(400).json({message:"this user alreday exits"});

        }
        const salt=await bcrypt.genSalt(10);
        const hashPass=await bcrypt.hash(password,salt)
       const newUser=new user({
        firstname,
        lastname,
        password:hashPass,
       })
       
      
    }
    catch(err){

    }
}
export const login=async(req,res)=>{
    const{email,firstname,lastname}=req.body;
    const User=await user.findOne(email)
}
export const singout=async(req,res)=>{}