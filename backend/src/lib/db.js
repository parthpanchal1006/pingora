import mongoose from "mongoose";

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URL;
    if (!mongoUri) {
      throw new Error("MONGO_URl is required");
    }
    const conn = await mongoose.connect(mongoUri);

    console.log("MongoDB Connected", conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection error", error.message);
    process.exit(1);

  }
}
