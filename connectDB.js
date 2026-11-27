import mongoose from "mongoose";

async function connectDatabase() {
    try {
            await mongoose.connect(process.env.DB_URI)
            console.log("database connected successfuly!✅")
    } catch (error) {
        console.log("database connection unsuccessful❌: ", error)
    }
}
export default connectDatabase