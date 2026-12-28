import EmployeeLeave from "../model/leaveRequests.js";
import employee from "../model/employeeSchema.js";

async function hrRemarks(req, res) {
    try {
        const { approved, remarks, requestID } = req.body;

        // if (!approved) {
        //     return res.json({ message: "HR not approved!" })
        // }

        const leaveExist = await EmployeeLeave.findById(requestID)

        if (!leaveExist) {
            return res.status(404).json({ message: "No leave exist!" })
        }

        const isRemarksPosted = await EmployeeLeave.findOne(
            {
                _id: requestID,
                hrRemarks: true
            }
        )

        if (isRemarksPosted) {
            return res.status(409).json({ message: "Remarks already posted!" })
        }

        if (approved === false) {
            await EmployeeLeave.updateOne(
                { _id: requestID },
                { $set: { hrApproved: approved, hrRemarks: remarks, leaveClosed: true, declined:true } }
            )

            return res.json({ message: "Employee Request Declined!" })
        }


        const updateWithHRremarks = await EmployeeLeave.updateOne(
            { _id: requestID },
            { $set: { hrApproved: approved, hrRemarks: remarks, leaveClosed: approved } }
        )

        if (!updateWithHRremarks.modifiedCount) {
            return res.status(400).json({ message: "Can't update by HR!" })
        }

        const employeeUpdate = await employee.updateOne(
            { _id: leaveExist.employeeID },
            { $inc: { leaveBalence: -1 } }
        )

        if (!employeeUpdate.modifiedCount) {
            return res.status(400).json({ message: "Leave approved, but employee balance could not be updated!" })
        }
        res.status(200).json({ message: "Remarks posted successfully!" })

    } catch (err) {
        console.log("Error while approving by HR: ", err)
        res.json({ message: "There is an error while approving by HR!" })
    }
}

export default hrRemarks