import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        
        await mongoose.connect(process.env.MONGGODB_CONNECTSTRING)
        console.log("Connect DB thanh cong");

    } catch (error) {
        console.log(error)
        process.exit(1)
    }   
}