import auth from "./auth.js"

const admin = (req,res,next)=>{
    if(req.user.role!=="admin"){
        return res.status(403).json({
            erroe: "Admin Only"
        })
    }

  next()

}

export default admin;