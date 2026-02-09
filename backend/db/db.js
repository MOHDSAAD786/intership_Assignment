import mongoosh from "mongoose";
export const connectdb=async()=>{
    try {
        await mongoosh.connect(process.env.MONGO_URL);
        console.log("Database is Connected")
    } catch (error) {
         console.log(`database connected error`,{error})
    }
  
}