import { validateUserPerMinReq } from "../utils/validateUserReqRateLimit";

const rateLimit=async (req,res,next)=>{
    const userId=req.userId;

    const reqPath=req.path;

    // find user per min req
    // const perMinReq= PerMinUser.find({userId:userId});

    const redisCheckResult=await redisCheck(userId,reqPath)

    if (redisCheckResult.goNext){
        next()
    }

     const result=await validateUserPerMinReq(perMinReq,path);

     if (!result){
        res.status(429).json({
            message:"Rate limit hit."
        })
     }

     next()

}

export default rateLimit;