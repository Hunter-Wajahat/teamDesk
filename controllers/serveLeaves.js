import EmployeeLeave from "../model/leaveRequests.js";
import decodeJwt from "../modules/jwt_decode.js";

async function serveLeaveRequests(req, res) {
    try {
        const { admin_auth } = req.cookies;

        const decoded = await decodeJwt(admin_auth)
        console.log(decoded)
        if (decoded.signatureType == "HR") {
            const leavesForHR = EmployeeLeave.find({ hodApproved: true, leaveClosed: false })

            return res.json({ leavesForHR })
        }

        else {

            const leavesData = await EmployeeLeave.find({hrApproved: false, hodApproved: false, leaveClosed:false})

            if (!leavesData) {
                return res.status(404).json({ message: "Cannot retrieve data!" })
            }

            res.status(200).json({ leavesData })
        }

    } catch (err) {
        console.log("while serving leave requests: ", err)
        res.status(500).json({ message: "There is an error while retrieving leave data(s)" })
    }
}

export default serveLeaveRequests