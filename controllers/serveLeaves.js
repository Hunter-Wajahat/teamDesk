import EmployeeLeave from "../model/leaveRequests.js";

async function serveLeaveRequests(req, res) {
    try {
        
        const leavesData = await EmployeeLeave.aggregate([
            {$match: {hodRemarks: false, hrRemarks: false}}
        ])
    
        if(!leavesData){
            return res.status(404).json({message: "Cannot retrieve data!"})
        }
    
        res.status(200).json({ leavesData })
    } catch (err) {
        console.log("while serving leave requests: ", err)
        res.status(500).json({message: "There is an error while retrieving leave data(s)"})
    }
}

export default serveLeaveRequests