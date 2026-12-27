import employee from "../model/employeeSchema.js";
import encoded_jwt from "../modules/jwt_encoded.js";
import jwt from "jsonwebtoken";

async function employeeSignUp(req, res) {
    const jwtsecret = process.env.jwt_secret;
    try {
        const authcookie = req.cookies?.employee_auth;
        if(authcookie){
            return res.json({message: "you're already loged in!"})
        }
        const {
            name,
            role,
            department,
            designation,
            employeeCode
        } = req.body;

        const newEmployee = new employee({
            name: name,
            role: role,
            department: department,
            designation: designation,
            employeeCode: employeeCode
        })
        

        const jwtPayload = {
            name: name,
            role: role,
            code: employeeCode,
            id: newEmployee._id.toString()
        }

        const employeeToken = jwt.sign(jwtPayload, jwtsecret)
        res.cookie("employee_auth", employeeToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/"
        }).status(200).json({message:"cookie sent successfuly!", type:"employee", name: name, designation: designation, department: department})
        await newEmployee.save()
        

    } catch (err) {
        console.log("signing in error: ", err)
        res.status(500).json({message: "there is an error while signing up (Employee)", error: err})
    }

}

export default employeeSignUp;