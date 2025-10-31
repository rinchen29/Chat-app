import mongoose from "mongoose";

const url = "mongodb://localhost:27017/chatPen";

export const connectDatabase = async () => {
    try {
        await mongoose.connect(url);
        console.log("MongoDB is successfully connected");
    } catch (error) {
        console.error("Database connection error:", error);
    }
};
