import EmployeeLeave from "../model/leaveRequests.js";
import decodeJwt from "../modules/jwt_decode.js";

async function serveApprovedLeaves(req, res) {
    try {
        const { admin_auth: adminToken } = req.cookies ?? {};
        if (!adminToken) {
            return res.status(401).json({ message: "No token provided!" });
        }

        const adminPayload = await decodeJwt(adminToken);
        const signature = adminPayload?.signature;
        console.log(adminPayload)

        if (typeof signature !== "string") {
            return res.status(401).json({ message: "Invalid token" });
        }

        if (signature !== "HR" && signature !== "HOD") {
            return res.status(403).json({ message: "Access denied" });
        }

        const filter = signature === "HR"
            ? { leaveClosed: true }
            : { hodApproved: true };
        const leavesData = await EmployeeLeave.find(filter);

        return res.status(200).json({ leavesData });
    } catch (err) {
        console.log("Error while serving approved leave requests:", err);
        return res.status(500).json({
            message: "There is an error while retrieving approved leave data."
        });
    }
}

export default serveApprovedLeaves;