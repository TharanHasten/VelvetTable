import mongoose from "mongoose"
import { DBNAME } from "../constants.js"

const connectionDb=async ()=> {
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}/${DBNAME}`)
        console.log(`Mongo db connected to host!!: ${connectionInstance.connection.host}`);
    } catch (error) { 
        console.log("mongo db connection error",error);
        process.exit(1);
        
    }
}
export default connectionDb