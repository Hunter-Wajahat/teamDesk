import { Router } from "express";
import adminMiddleware from "../middlewares/adminMiddleware.js";
import serveLeaveRequests from "../controllers/serveLeaves.js";
import getSpecificLeaveRequest from "../controllers/specLeaveReq.js";


const adminRoute = Router()

adminRoute.use(adminMiddleware)

adminRoute.get("/read", (req, res)=>{
    res.json({message: "admin Router"})
})

adminRoute.get('/leave_requests', serveLeaveRequests)
adminRoute.get('/leave_request/:id', getSpecificLeaveRequest)


export default adminRoute;