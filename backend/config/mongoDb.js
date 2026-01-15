import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);

    if (connect) {
      console.log("MongoDb Connected Successfully! ✅");
    } else {
      console.log("ERROR IN DATABASE CONNECTION ❌");
    }
  } catch (error) {
    console.log('ERROR IN MONGODB CATCH PART');
    console.log(error.message);
  }
};

export default connectDB;
