import { Router } from "express";
import employeeSignUp from "../controllers/employeeSignup.js";
import seniorSignup from "../controllers/seniorSignup.js";
import validate_login from "../controllers/validate_login.js";

const authRoute = Router()

authRoute.post("/employee/sign_in", employeeSignUp)
authRoute.post("/admin/sign_in",seniorSignup )
authRoute.get('/validate_login', validate_login) 



export default authRoute;