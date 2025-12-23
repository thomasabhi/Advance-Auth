import mongoose from "mongoose";
import dotenv from "dotenv"


dotenv.config({})

export const connnectDB = async() => {
    try {
        const connect = await mongoose.connect(process.env.DB_CONNECTION as string)
        console.log(`MongoDB connected: ${connect.connection.host}`);
        
    } catch (error) {
        throw error
    }
}
