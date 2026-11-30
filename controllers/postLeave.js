import EmployeeLeave from "../model/leaveRequests.js";

async function postLeave(req, res) {
    try {
    const {name, employeeID, leaveType, designation, leaveDate, address, leaveReason, department} = req.body;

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