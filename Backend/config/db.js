import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI missing in .env");

  await mongoose.connect(uri);
  console.log("MongoDB connected:", mongoose.connection.host);
  console.log("Name:", mongoose.connection.name);
  console.log("Port:", mongoose.connection.port);
};

export default connectDB;
