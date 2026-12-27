import EmployeeLeave from "../model/leaveRequests.js";
import decodeJwt from "../modules/jwt_decode.js";

async function serveApprovedLeaves(req, res) {
    try {
        const { admin_auth: adminToken } = req.cookies ?? {};
        if (!adminToken) {
            return res.status(401).json({ message: "No token provided!" });
        }
        console.log(`the Params: ${req.query?.department}`)

        if(req.query?.employee && req.query?.department){
            console.log("the query exist!")
            const leavesData = await EmployeeLeave.find({
                name: req.query?.employee,
                department: req.query?.department
            })
            console.log(leavesData)

            return res.status(200).json({leavesData})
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

        // retrieve the data based on filter
        const employee = req?.body?.name;
        const department = req?.body?.department;
        if(employee && department){
            const leavesData = await EmployeeLeave.find({name: employee, department: department})
            res.status(200).json({leavesData})
        }

        const filter = signature === "HR"
            ? { leaveClosed: true, declined: false }
            : { hodApproved: true, declined: false };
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