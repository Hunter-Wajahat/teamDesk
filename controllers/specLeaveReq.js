import EmployeeLeave from "../model/leaveRequests.js";

async function getSpecificLeaveRequest(req, res) {
    try {
        const { id } = req.params;
        if (!id) {
            return res.json({ message: "No reference provided!" })
        }

        const leaveData = await EmployeeLeave.find({
            employeeID: id
        })

        if (!leaveData) {
            return res.status(404).json({ message: "Can't get the leave data from db" })
        }

        res.json({ leaveData })

    } catch (err) {
        console.log("Error while retrieving specific data: ", err )
        res.status(500).json({message: "There is an error while getting specific leave data"})
    }
}

export default getSpecificLeaveRequest;