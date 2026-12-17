import decodeJwt from "../modules/jwt_decode.js";

async function validate_login(req, res) {
    try {
        const admin_cookie = req.cookies?.admin_auth;
        const employee_auth = req.cookies?.employee_auth;

        if(admin_cookie){
            const logedIn = await decodeJwt(admin_cookie)
            return res.status(200).json({message: "welcome admin!", loged_in: true})
        }


        if(employee_auth){
            const logedIn = await decodeJwt(employee_auth)
            return res.status(200).json({message: "welcome!", loged_in: true})
        }

        else{
            res.status(401).json({message: "unAutharized!", loged_in: false})
        }
    } catch (err) {
        console.log("Error while validating token: ", err)
        res.json({message: "there is an error while validating cookie!", loged_in: false})
    }
}

export default validate_login