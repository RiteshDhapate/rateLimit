export const validateUserPerMinReq = async ( reqPath) => {
const perMinReq= PerMinUser.find({userId:userId});
    // max req hit count
    const reqPerMinCount = perMinReq.count;

    // // last refesh at 
    // const lastRefershAt = perMinReq.lastRefershAt;

     const lastRefershAt  =null

    const refeshWindow = perMinReq.refeshWindow;

    const userId = perMinReq.userId;

    let isIncressCount = false;

    const currentTime = Date.now()

    const userIdCountReq = await redisClient.get(`${userId}/ratelimit/${reqPath}`);

    if (!userIdCountReq) {
        const userIdCountReq = {
            "count": 1,
            "lastRefershAt": currentTime,
            "reqPerMinCount":reqPerMinCount
        };

        lastRefershAt=currentTime

        await redisClient.set(`${userId}/ratelimit/${reqPath}`, userIdCountReq);
        isIncressCount = false;
    }





    const lastRefershMin = lastRefershAt - currentTime;

    if (lastRefershMin >= refeshWindow) {


        const userIdCountReq = {
            "count": 1,
            "lastRefershAt": currentTime,
            "reqPerMinCount":reqPerMinCount
        };

        await redisClient.set(`${userId}/ratelimit/${reqPath}`, userIdCountReq);
        isIncressCount = false
    }

    if (isIncressCount) {
        await redisClient.set(`${userId}/ratelimit/${reqPath}`, {
            "count": userIdCountReq.count + 1
        });
    }



    if (userIdCountReq.count <= reqPerMinCount) {
        return true;
    }

    return false;




    // // get user hit req count on redis

    // const userIdCountReq = await redisClient.get(`${userId}/ratelimit/${reqPath}`);


    // let isFisrtTimeExist = false

    // if (!userIdCountReq) {
    //     await redisClient.set(`${userId}/ratelimit/${reqPath}`, 1);
    //     userIdCountReq = 1;
    //     isFisrtTimeExist = true
    // }

    // if (!isFisrtTimeExist) {
    //     await redisClient.set(`${userId}/ratelimit/${reqPath}`, userIdCountReq + 1);
    // }

    // if (userIdCountReq <= rateLimitCount) {
    //     return true;
    // }

    // return false;
}