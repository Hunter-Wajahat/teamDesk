import admindb from "../model/adminSchema.js";
import encoded_jwt from "../modules/jwt_encoded.js";

async function seniorSignup(req, res) {
    try {
        const { name, role, department, admin, signatureType, adminPass } = req.body;
        const protectionPass = process.env.admin_protection_pass;
        if (adminPass !== protectionPass) {
            return res.status(401).json({ message: "invalid credentials!" })
        }

        const adminData = new admindb({
            name,
            role,
            department,
            admin,
            signatureType
        })
        const adminPayload = {
            name: name,
            admin: admin,
            signature: signatureType
        }
        const adminToken = encoded_jwt(adminPayload)

        await res.cookie("admin_auth", adminToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/"
        }).status(200).json({message: "cookie sent!", loggedIn: admin})
        await adminData.save()

    } catch (err) {
        console.log("admin error: ", err)
        res.status(500).json({ message: "there is an error while signing up! (admin)", error: err })
    }
}

export default seniorSignup;