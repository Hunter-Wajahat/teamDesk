import EmployeeLeave from "../model/leaveRequests.js";

async function serveDeclinedRequests(req, res) {
    try {
        const leavesData = await EmployeeLeave.find({ declined: true }).select("-employeeID");
        return res.status(200).json({ leavesData });
    } catch (err) {
        console.log("Error while serving declined leave requests:", err);
        return res.status(500).json({
            message: "There is an error while retrieving declined leave data."
        });
    }
}

export default serveDeclinedRequests;