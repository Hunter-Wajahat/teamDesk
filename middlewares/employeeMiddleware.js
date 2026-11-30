import decodeJwt from "../modules/jwt_decode.js";

async function employeeMiddleware(req, res, next) {
    const {employee_auth} = req.cookies;

    if(!employee_auth){
        return res.status(401).json({message: "No token provided!"})
    }

    const decodedToken = await decodeJwt(employee_auth)
    console.log("employee decoded: ",decodedToken)

    if(!decodedToken){
        return res.status(401).json({message: "Invalid token!"})
    }

    next()
}

export default employeeMiddleware;