import { Router } from "express";
import employeeMiddleware from "../middlewares/employeeMiddleware.js";
import postLeave from "../controllers/postLeave.js";

const employeeRouter = Router()

employeeRouter.use(employeeMiddleware)

employeeRouter.post('/submit_leave', postLeave)
employeeRouter.get('/read', (req, res)=>{
    res.send("Employee route!")
})

export default employeeRouter