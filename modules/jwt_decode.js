import jwt from "jsonwebtoken";
async function decodeJwt(token) {
    try {
        const jwtsecret = process.env.jwt_secret;

        const verifiedToken = await jwt.verify(token, jwtsecret)
        if(!verifiedToken){
            return false
        }
        return verifiedToken
    } catch (error) {
        return error
    }

}

export default decodeJwt;