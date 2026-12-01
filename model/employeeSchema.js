import mongoose from "mongoose";
const {Schema} = mongoose;

const employeeSchema = new Schema({
    name: String,
    role: String,
    department: String,
    designation: String,
    leaveBalence: {
        type: Number,
        default: 60
    },
    leaveCatagory: {
        paidLeaves: Number,
        nonPaidLeaves: Number
    },
    employeeCode: String
})

const employee = mongoose.model("employee", employeeSchema)

export default employee