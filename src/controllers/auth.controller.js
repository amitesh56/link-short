const usermodel = require("../models/user.model")
const validateData = require("../middleware/datavalidation.middleware")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

async function signup(req,res) {
    try {
        const formated = validateData.safeParse(req.body);
        if(!formated.success){
           return res.status(404).json({
                message : formated.error.errors.map(e=>e.message)
            })
        }

        const{username,email,password} = formated.data;

        const userExisist = await usermodel.findOne({$or :[{username},{email}]})
        if(userExisist){
            return res.status(401).json({
                message : "user already exisist please login"
            })
        }

        const passwordEncrypt = await bcrypt.hash(password, parseInt(process.env.SALT))
        const result = await usermodel.create({
            username,email,password : passwordEncrypt
        })

        const token = jwt.sign({id:result._id}, process.env.JWT_SECRET)
        
        res.cookie("token",token)

        res.status(201).json({
            message : "user is register successfully"
        })

        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
}

async function login(req,res) {
    try {
        const formated = validateData.safeParse(req.body);
        if(!formated.success){
           return res.status(404).json({
                message : formated.error.errors.map(e=>e.message)
            })
        }

        const{username,email,password} = formated.data;

        const userExisist = await usermodel.findOne({$or :[{username},{email}]})
        if(!userExisist){
            return res.status(401).json({
                message : "user not exisist please register"
            })
        }

        const passwordEncrypt = await bcrypt.compare(password, userExisist.password)
        if(!passwordEncrypt){
            return res.status(401).json({
                message : "wrong password"
            })
        }

        const token = jwt.sign({id:userExisist._id}, process.env.JWT_SECRET)
        
        res.cookie("token",token)

        res.status(201).json({
            message : "user is login successfully"
        })

        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
}

module.exports = {signup,login}