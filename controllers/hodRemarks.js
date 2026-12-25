import EmployeeLeave from "../model/leaveRequests.js";

async function hodRemarks(req, res) {
    try {
        const {approved, remarks, requestID} = req.body;

        // if(!approved){
        //     return res.json({message: "Not approved!"})
        // }

        const leaveExist = await EmployeeLeave.findById(requestID)

        if(!leaveExist){
            return res.status(404).json({message: "No leave exist!"})
        }


        const isRemarksPosted = await EmployeeLeave.findOne(
            {
                _id: requestID,
                hodApproved: true
            }
        )

        if(isRemarksPosted){
            return res.status(409).json({message: "Remarks already posted!"})
        }

        if(approved === false){
            await EmployeeLeave.updateOne(
                {_id: requestID},
                {$set: {hodApproved: approved, hodRemarks: remarks, leaveClosed:true, declined:true }}
            )

            return res.json({message: "Request declined!", requestApproved: false})
        }

        const updateLeaveRemarks = await EmployeeLeave.updateOne(
            {_id: requestID},
            {$set: {hodApproved: approved, hodRemarks: remarks}}
        )

        if(updateLeaveRemarks){
            res.json({requestApproved:true})
        }


    } catch (err) {
        console.log("Error while posting hod remarks: ", err)
        res.status(500).json({message: "There is an error while posting HOD remarks!"})
    }
}

export default hodRemarks