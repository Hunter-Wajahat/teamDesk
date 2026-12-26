import EmployeeLeave from "../model/leaveRequests.js";
import decodeJwt from "../modules/jwt_decode.js";

async function leaveStatus(req, res) {
    try {
        const { employee_auth } = req.cookies;
        const employeePayload = await decodeJwt(employee_auth);

        if (!employeePayload || typeof employeePayload.id !== "string") {
            return res.status(401).json({ message: "Invalid employee token!" });
        }

        const leaveStatus = await EmployeeLeave.find({
            employeeID: employeePayload.id,
            leaveClosed: false
        }).select("name employeeID leaveType designation department leaveDate leaveReason hodApproved hodRemarks hrApproved hrRmarks leaveClosed");

        if (leaveStatus.length === 0) {
            return res.status(404).json({ message: "No closed leave requests found!", leave_status: false });
        }

        return res.status(200).json({ leaveStatus });
    } catch (err) {
        console.log("Error while retrieving leave status: ", err);
        return res.status(500).json({ message: "There is an error while retrieving leave status!", leave_status: false });
    }
}

export default leaveStatus;