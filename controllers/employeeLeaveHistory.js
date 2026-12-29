import EmployeeLeave from "../model/leaveRequests.js";
import decodeJwt from "../modules/jwt_decode.js";

async function findEmployeeLeaveHistory(employeeID) {
    return EmployeeLeave.find({
        employeeID,
        leaveClosed: true
    })
        .sort({ "leaveDate.from": -1 })
        .lean();
}

async function employeeLeaveHistory(req, res) {
    try {
        const { employee_auth: employeeToken } = req.cookies ?? {};
        const employeePayload = employeeToken ? await decodeJwt(employeeToken) : null;

        if (typeof employeePayload?.id !== "string") {
            return res.status(401).json({ message: "Invalid employee token!" });
        }

        const leaveHistory = await findEmployeeLeaveHistory(employeePayload.id);
        return res.status(200).json({ leaveHistory });
    } catch (error) {
        console.error("Error retrieving employee leave history:", error);
        return res.status(500).json({
            message: "There was an error retrieving leave history."
        });
    }
}



export default employeeLeaveHistory;