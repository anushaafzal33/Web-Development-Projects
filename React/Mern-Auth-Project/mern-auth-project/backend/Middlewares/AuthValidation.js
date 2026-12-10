const Joi = require('joi'); //import joi library for validation

//FOR SIGNUP VALIDATION
const signupValidation = (req,res,next)=>{

    //first prepare schema 
    const schema = Joi.object({
        //request any wali hae object ke form me client k side se
        name: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required()
    });
    const {error} = schema.validate(req.body); //validate krna hae req.body ko schema k against
    if(error){
        return res.status(400).json({message: "Bad request", error});
    }
    next();
}

//FOR LOGIN VALIDATION
const loginValidation = (req,res,next)=>{

    //first prepare schema 
    const schema = Joi.object({
        //request any wali hae object ke form me client k side se
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required()
    });
    const {error} = schema.validate(req.body); //validate krna hae req.body ko schema k against
    if(error){
        return res.status(400).json({message: "Bad request", error});
    }
    next();
}
module.exports = {signupValidation, loginValidation};