import decodeJwt from "../modules/jwt_decode.js";
import hodRemarks from "./hodRemarks.js";
import hrRemarks from "./hrRemarks.js";

async function hrHodRemarks(req, res) {
    
    const {admin_auth} = req.cookies;
    
    if(!admin_auth){
        return res.status(404).json({message: "token not found!"})
    }

    const adminPayload = await decodeJwt(admin_auth)

    if(adminPayload.signature == "HOD"){
       return hodRemarks(req, res)
    }

    if(adminPayload.signature == "HR"){
        return hrRemarks(req, res)
    }
}

export default hrHodRemarks