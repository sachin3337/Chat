import jwt from 'jsonwebtoken'
import User from '../models/User.js';


// this process when you have already account and you go on save url after 3 day they then website check using followung steps
// first check the token that are created when you login or create account in this case we create toke for 30day token = userid and secret id
// verify it give full history of user
export const protect = async(req,res, next)=>{
    let token = req.headers.authorization; 

    // this middleware run before the getuser and verify and give userinfo to getuser controller
    try {
       const decoded =  jwt.verify(token, process.env.JWT_SECRET)
       const userId = decoded.id;
       
    
        const user = await User.findById(userId)

        if(!user){
            return res.json({success: false, message:"Not authorized, user not found"});
        }
        req.user = user;
        next();

    } catch (error) {
        res.status(401).json({message:"Not authorized, token failed "})
    }
}
