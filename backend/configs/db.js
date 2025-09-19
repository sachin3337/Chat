import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        mongoose.connection.on('connected',()=>console.log("Daatabase Connected"))
        await mongoose.connect(`${process.env.MONGODB_URL}/quickgpt`)
    }catch(error){
        console.log(error.message)
    }
}

export default connectDB;
