import { Router } from "express";
import employeeMiddleware from "../middlewares/employeeMiddleware.js";

const employeeRouter = Router()

employeeRouter.use(employeeMiddleware)

employeeRouter.get('/read', (req, res)=>{
    res.send("Employee route!")
})

export default employeeRouter