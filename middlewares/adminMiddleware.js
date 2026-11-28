import decodeJwt from "../modules/jwt_decode.js";

async function adminMiddleware(req, res, next) {
    const {admin_auth} = req.cookies;


    if(!admin_auth){
        return res.status(401).json({message: "No token provided!"})
    }

    const decodedToken = await decodeJwt(admin_auth)
    
    if(!decodedToken){
        return res.status(401).json({message: "Invalid token"})
    }

    next()
}

export default adminMiddleware