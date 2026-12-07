import EmployeeLeave from "../model/leaveRequests";

async function hodRemarks(req, res) {
    try {
        const {approved, hodremarks, requestID} = req.body;

        if(!approved){
            return res.json({message: "Not approved!"})
        }

        const updateLeaveRemarks = await EmployeeLeave.updateOne(
            {_id: requestID},
            {$set: {hodApproved: approved, hodRemarks: hodremarks}}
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