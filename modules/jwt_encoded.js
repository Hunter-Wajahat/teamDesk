import jwt  from "jsonwebtoken";
async function encoded_jwt(data) {
    try {
        const jwtSecret = process.env.jwt_secret;
        if(data){
            const encoded = jwt.sign(data, jwtSecret)
            console.log("encode: ", encoded)
            return encoded
        }
    } catch (err) {
        return {message:"there is an error while encoding token", error: err}
    }
}

export default encoded_jwt