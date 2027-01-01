import jwt from "jsonwebtoken";
import employee from "../model/employeeSchema.js";

async function employeeLogin(req, res) {
    try {
        const { employeeCode, name } = req.body ?? {};

        if (typeof employeeCode !== "string" || !employeeCode.trim()) {
            return res.status(401).json({ message: "Invalid employee code" });
        }

        const existingEmployee = await employee.findOne({
            name: name,
            employeeCode: employeeCode.trim()
        });

        if (!existingEmployee) {
            return res.status(401).json({ message: "Invalid employee code" });
        }

        const jwtSecret = process.env.jwt_secret;
        if (!jwtSecret) {
            throw new Error("jwt_secret is not configured");
        }

        const token = jwt.sign({
            name: existingEmployee.name,
            role: existingEmployee.role,
            code: existingEmployee.employeeCode,
            id: existingEmployee._id.toString()
        }, jwtSecret);

        return res.cookie("employee_auth", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/"
        }).status(200).json({
            message: "Login successful",
            type: "employee",
            name: existingEmployee.name,
            designation: existingEmployee.designation,
            department: existingEmployee.department
        });
    } catch (err) {
        console.error("Employee login error:", err);
        return res.status(500).json({ message: "There was an error while logging in" });
    }
}

export default employeeLogin;