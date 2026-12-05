import express from "express"
import AppDataSource from "../config/data-source.js"
import User from "../entities/User.js"

const router=express.Router()

const userRepo=AppDataSource.getRepository(User)
router.post("/",async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser= await userRepo.findOneBy({email:email})

        if(existingUser)
        {
            return res.status(409).json({msg:"user already exists"})
        }
        
        const newUser=userRepo.create({
            name,
            email,
            password
        })
        const savedUser= await userRepo.save(newUser)
        return res.status(201).json({
            msg:"user created successfully",
            user:savedUser
        });

}catch(error)
{
    return res.status(500).json({
        msg:"error while creating user",
        error:error.message
    })
}
})

export default router

