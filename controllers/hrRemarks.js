import EmployeeLeave from "../model/leaveRequests";

async function hrRemarks(req, res) {
    try {
        const {approved, hrsRemarks, reqeustID} = req.body;

        if(!approved){
            return res.json({message: "HR not approved!"})
        }
        const updateWithHRremarks = await EmployeeLeave.updateOne(
            {_id: requestID},
            {$set: {hrApproved: approved, hrRmarks: hrsRemarks, leaveClosed:approved}}
        )
        if(!updateWithHRremarks){
            res.json({message: "Can't update by HR!"})
        }
        res.statu(200).json({message: "Remarks posted successfuly!"})
        
    } catch (err) {
        console.log("Error while approving by HR: ", err)
        res.json({message: "There is an error while approving by HR!"})
    }
}