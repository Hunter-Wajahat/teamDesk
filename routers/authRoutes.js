import { Router } from "express";
import employeeSignUp from "../controllers/employeeSignup.js";
import seniorSignup from "../controllers/seniorSignup.js";

const authRoute = Router()

authRoute.post("/employee/sign_in", employeeSignUp)
authRoute.post("/admin/sign_in",seniorSignup )



export default authRoute;