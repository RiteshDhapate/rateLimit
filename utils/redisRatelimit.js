const redisCheck=async(userId,reqPath)=>{
    const result= await redisClient.get(`${userId}/ratelimit/${reqPath}`);

    if (!result){
        return {
            "goNext":false,
            "callRefesh":true
        }
    }

    const currentTime=Date.now()

     const lastRefershMin = result.lastRefershAt - currentTime;

     if (lastRefershMin >= refeshWindow) {
        return {
            "goNext":false,
            "callRefesh":true
        }
     }

     if (userIdCountReq.count <= perMinReq.reqPerMinCount) {
        return {
            "goNext":true,
            "callRefesh":false
        }
    }


    return{
            "goNext":false,
            "callRefesh":true
        }

}