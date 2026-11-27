import { Router } from "express";
import adminMiddleware from "../middlewares/adminMiddleware.js";


const adminRoute = Router()

adminRoute.use(adminMiddleware)

adminRoute.get("/read", (req, res)=>{
    res.json({message: "admin Router"})
})


export default adminRoute;