import { Router } from "express";
import adminMiddleware from "../middlewares/adminMiddleware.js";
import serveLeaveRequests from "../controllers/serveLeaves.js";
import serveApprovedLeaves from "../controllers/approvedLeaves.js";
import serveDeclinedRequests from "../controllers/serveDeclinedRequests.js";
import getSpecificLeaveRequest from "../controllers/specLeaveReq.js";
import hrHodRemarks from "../controllers/hrOrHodRemarks.js";
import { adminEmployeeLeaveHistory } from "../controllers/employeeLeaveHistory.js";


const adminRoute = Router()

adminRoute.use(adminMiddleware)

adminRoute.get("/read", (req, res)=>{
    res.json({message: "admin Router"})
})

adminRoute.get('/leave_requests', serveLeaveRequests)
adminRoute.get('/approved_leaves', serveApprovedLeaves)
adminRoute.get('/declined_leaves', serveDeclinedRequests)
adminRoute.post('/leave_history', adminEmployeeLeaveHistory)
adminRoute.get('/leave_request/:id', getSpecificLeaveRequest)

//POST Requests
adminRoute.post('/post_remarks', hrHodRemarks)


export default adminRoute;