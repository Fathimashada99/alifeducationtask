const jwt=require("jsonwebtoken");

function auth(req,res,next){
    const token=req.headers.authorization?.split("")[1];
    if(!token) return res.sendStatus(401);
    try{
        req.user=jwt.verify(token,"SECRET");
        next();
    }
    catch{
        res.sendStatus(403);
    }
}

function adminOnly(req,res,next){
    if(req.user.role!=="ADMIN")
     return  res.sendStatus(403);
     next();
}

module.exports={auth,adminOnly};