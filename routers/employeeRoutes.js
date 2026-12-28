import { Router } from "express";
import employeeMiddleware from "../middlewares/employeeMiddleware.js";
import postLeave from "../controllers/postLeave.js";
import leaveStatus from "../controllers/leaveStatus.js";
import employeeLeaveHistory from "../controllers/employeeLeaveHistory.js";

const employeeRouter = Router()

employeeRouter.use(employeeMiddleware)

employeeRouter.post('/submit_leave', postLeave)
employeeRouter.get('/leave_status', leaveStatus)
employeeRouter.get('/leave_history', employeeLeaveHistory)
employeeRouter.get('/read', (req, res)=>{
    res.send("Employee route!")
})

export default employeeRouter