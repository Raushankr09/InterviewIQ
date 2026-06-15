import mongoose from "mongoose";

const connectDb = async () => {
  try{
    await mongoose.connect(process.env.mogodb_url)
    console.log("MongoDB connected successfully") 
  }
  catch(error){ 
        console.log('DataBase Error ${error}')
  }
  
}

export default connectDb