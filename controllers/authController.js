import bcrypt from "bcryptjs";
import {User} from "../models/index.js";
import {generateToken} from "../utils/token.js";

export const register = async(req,res)=>{

try{

const {name,email,password,role} = req.body;

const hashed = await bcrypt.hash(password,10);

const user = await User.create({
name,
email,
password:hashed,
role
});

res.status(201).json(user);

}catch(err){

res.status(500).json(err.message);

}

};

export const login = async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({where:{email}});

if(!user)
return res.status(404).json({message:"User not found"});

const match = await bcrypt.compare(password,user.password);

if(!match)
return res.status(401).json({message:"Invalid password"});

const token = generateToken(user);

res.json({token,user});

}catch(err){

res.status(500).json(err.message);

}

};
