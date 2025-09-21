import { ApiResponse } from '../utils/api-response.js';
import { asyncHandler } from '../utils/async-handler.js';

/** 
const healthCheck = async (req, res, next) =>{
    try{
        const user = getuserfromdb()
        res
        .status(200)
        .json(new apiResponse(200, {message :"Success : server is running"}));
    }catch(err){
        // return res.status(500).json(new apiResponse(500, "Something went wrong"));
        next(err);
    }
}
*/
const healthCheck = asyncHandler(async (req, res) => {
    res
        .status(201)
        .json(new ApiResponse(200,{message :"Success : server is running"}));
});

export {healthCheck};