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
        hodRemarks: {type: Boolean, default: false},
        hrRemarks: {type: Boolean, default: false}   
})

const EmployeeLeave = mongoose.model("employeeLeave", employeeLeavesSchema)

export default EmployeeLeave