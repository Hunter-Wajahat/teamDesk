import EmployeeLeave from "../model/leaveRequests.js";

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

            return res.status(403).json({ message: "Employee Request Declined!" })
        }


        const updateWithHRremarks = await EmployeeLeave.updateOne(
            { _id: requestID },
            { $set: { hrApproved: approved, hrRmarks: remarks, leaveClosed: approved } }
        )
        if (!updateWithHRremarks) {
            res.json({ message: "Can't update by HR!" })
        }
        res.status(200).json({ message: "Remarks posted successfuly!" })

    } catch (err) {
        console.log("Error while approving by HR: ", err)
        res.json({ message: "There is an error while approving by HR!" })
    }
}

export default hrRemarks