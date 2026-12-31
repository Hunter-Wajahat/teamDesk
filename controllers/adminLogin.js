import jwt from "jsonwebtoken";
import admindb from "../model/adminSchema.js";

async function adminLogin(req, res) {
    try {
        const { name, role, department, adminPass } = req.body ?? {};

        if (
            typeof name !== "string" ||
            typeof role !== "string" ||
            typeof department !== "string" ||
            typeof adminPass !== "string" ||
            !name.trim() ||
            !role.trim() ||
            !department.trim()
        ) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        if (!process.env.admin_protection_pass || adminPass !== process.env.admin_protection_pass) {

            return res.status(401).json({ message: "Invalid credentials" });
        }

        const admin = await admindb.findOne({
            name: name.trim(),
            role: role.trim(),
            department: department.trim(),
            admin: true
        });
        console.log(admin)

        if (!admin || !["HR", "HOD"].includes(admin.signatureType)) {
            console.log("bug is here!")
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const jwtSecret = process.env.jwt_secret;
        if (!jwtSecret) {
            throw new Error("jwt_secret is not configured");
        }

        const token = jwt.sign({
            name: admin.name,
            admin: admin.admin,
            signature: admin.signatureType
        }, jwtSecret);

        return res.cookie("admin_auth", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/"
        }).status(200).json({
            message: "Login successful",
            loggedIn: admin.admin,
            type: admin.signatureType
        });
    } catch (err) {
        console.error("Admin login error:", err);
        return res.status(500).json({ message: "There was an error while logging in" });
    }
}

export default adminLogin;