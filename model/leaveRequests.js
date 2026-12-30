import mongoose from "mongoose"
const { Schema } = mongoose;

const employeeLeavesSchema = new Schema({
    name: String,
    employeeID: String,
    leaveType: String,
    designation: String,
    department: String,
    leaveDate: {
        from: {type: Date},
        to: {type: Date},
        totalDays: {type: Number}
        },
        address: String,
        leaveReason: String,
        hodApproved: {type: Boolean, default: false},
        hodRemarks: String,
        hrApproved: {type: Boolean, default: false} ,
        hrRemarks: String,
        leaveClosed: {type: Boolean, default: false},
        declined: {type: Boolean, default: false}
}, {timestamps:true})

const EmployeeLeave = mongoose.model("employeeLeave", employeeLeavesSchema)

export default EmployeeLeave