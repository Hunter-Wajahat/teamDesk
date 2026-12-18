import admindb from "../model/adminSchema.js";
import encoded_jwt from "../modules/jwt_encoded.js";
import jwt from "jsonwebtoken"

async function seniorSignup(req, res) {
    const jwtSecret = process.env.jwt_secret
    try {
        const { name, role, department, admin, signatureType, adminPass } = req.body;
        const protectionPass = process.env.admin_protection_pass;

        if (adminPass !== protectionPass) {
            return res.status(401).json({ message: "invalid credentials! username or password" })
        }

        const userExist = await admindb.findOne({name: name, role: role, department: department})
        console.log("exist: ", userExist)

        if(userExist){
            return res.status(409).json({message: "User already exist"})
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
        // const adminToken = encoded_jwt(adminPayload)
        const adminToken = await jwt.sign(adminPayload, jwtSecret)
        console.log("sign in token: ", adminToken)

        await res.cookie("admin_auth", adminToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/"
        }).status(200).json({message: "cookie sent!", loggedIn: admin, type: signatureType})
        await adminData.save()

    } catch (err) {
        console.log("admin error: ", err)
        res.status(500).json({ message: "there is an error while signing up! (admin)" })
    }
}

export default seniorSignup;