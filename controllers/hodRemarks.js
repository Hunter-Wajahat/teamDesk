import EmployeeLeave from "../model/leaveRequests.js";

async function hodRemarks(req, res) {
    try {
        const {approved, remarks, requestID} = req.body;

        if(!approved){
            return res.json({message: "Not approved!"})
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