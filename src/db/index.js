import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅connected to db");

    }
    catch (error) {
        console.error("❌found error in connecting db",error);
        process.exit(1);
    }
}

export default connectDb