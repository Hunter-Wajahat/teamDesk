import EmployeeLeave from "../model/leaveRequests.js";
import employee from "../model/employeeSchema.js";
import decodeJwt from "../modules/jwt_decode.js";
import calculateDays from "../modules/dateCount.js";

async function postLeave(req, res) {
    try {
    const {name, leaveType, designation, leaveDate,leaveEndDate, address, leaveReason, department} = req.body;
    const {employee_auth} = req.cookies
    const cookiePayload = await decodeJwt(employee_auth)
    if(!cookiePayload){
        return res.status(404).json({message: "token not found!"})
    }
    console.log("employee id: ", cookiePayload)


    const employeedata = await employee.findById(cookiePayload.id)
    .select("leaveBalence")
    .lean()
        console.log("employee balence: ", employeedata)

    if(employeedata.leaveBalence == 0 && leaveType == "non paid"){
        return res.status(403).json({message:"Application rejected due to insufficient leave balence!"})
    }

    const isApplied = await EmployeeLeave.findOne({employeeID: cookiePayload.id, leaveClosed: false})
    console.log("is applied: ", isApplied)
    if(isApplied){
        return res.status(409).json({message: "There is already an applied leave of you!"})
    }

    const daysQty = await calculateDays(leaveDate, leaveEndDate)
    console.log(daysQty)

    const submission = new EmployeeLeave({
        name:name,
        employeeID:cookiePayload.id,
        leaveType: leaveType,
        designation:designation,
        leaveDate: {
        from: leaveDate,
        to: leaveEndDate,
        totalDays: daysQty
        },
        address:address,
        leaveReason: leaveReason,
        department: department
    })

    await submission.save()

    
    res.status(200).json({message: "Leave request forwarded successfully!", lastDate: leaveEndDate })

    } catch (err) {
        console.log("error while submiting leave: ", err)
        res.json({message: "There is an error while submiting leave request"})
    }
}

export default postLeave;