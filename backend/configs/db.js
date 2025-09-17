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


// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URL, {
//       dbName: "quickgpt", // ✅ safer than appending manually
//     });

//     console.log("✅ Database Connected");
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error.message);
//     process.exit(1); // stop server if DB fails
//   }
// };

// export default connectDB;
