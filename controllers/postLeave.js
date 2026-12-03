import EmployeeLeave from "../model/leaveRequests.js";
import employee from "../model/employeeSchema.js";

async function postLeave(req, res) {
    try {
    const {name, employeeID, leaveType, designation, leaveDate, address, leaveReason, department} = req.body;

    console.log("employee id: ", employeeID)

    const employeedata = await employee.findById(employeeID)
    .select("leaveBalence")
    .lean()
        console.log("employee balence: ", employeedata)

    if(employeedata.leaveBalence == 0 && leaveType == "non paid"){
        return res.status(403).json({message:"Application rejected due to insufficient leave balence!"})
    }

    const isApplied = EmployeeLeave.find({employeeID: employeeID, leaveClosed: false})

    if(isApplied){
        return res.status(409).json({message: "There is already an applied leave of you!"})
    }

    const submission = new EmployeeLeave({
        name:name,
        employeeID:employeeID,
        leaveType: leaveType,
        designation:designation,
        leaveDate:leaveDate,
        address:address,
        leaveReason: leaveReason,
        department: department
    })

    await submission.save()

    res.status(200).json({message: "Leave request forwarded successfully!"})
    } catch (err) {
        console.log("error while submiting leave: ", err)
        res.json({message: "There is an error while submiting leave request"})
    }
}

export default postLeave;