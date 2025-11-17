const User = require('../Models/User') ;
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken')
require('dotenv').config();

 const signup = async (req, res)=>{
    try{
        const {name, email, password} = req.body;
        const user = await User.findOne({email});
        if(user){
            return  res.status(400).json({message: "User already exists", success: false});
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashPassword});
        await newUser.save();
        res.status(201).json({message: "User created successfully", success: true});
    }
    catch(err){
        res.status(500).json({message: "Internal Server Error", err, success: false});
    }
}

const login = async (req, res)=>{
    try{
        const { email, password} = req.body;
        const user = await User.findOne({email});
        const errorMsg = "Email or Password is wrong"
        if(!user){
            return  res.status(403).json({message: errorMsg, success: false});
        }
        const isPassEqual = await bcrypt.compare(password, user.password);
        if(!isPassEqual)
        {
            return res.status(403).json({message: errorMsg, success: false})
        }

        const jwtToken = await jwt.sign(
            {email : user.email, _id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )

        res.status(200).json({
            message: "Login Success",
            success: true,
            jwtToken,
            email,
            name: user.name
        })
    }
    catch(err){
        res.status(500).json({message: "Internal Server Error", err, success: false});
    }
}

module.exports = { signup, login };

