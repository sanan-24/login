const User = require('../Models/User') ;

 const signup = async (req, res)=>{
    try{
        const {name, email, password} = req.body;
        const user = await User.findOne({email});
        if(user){
            return  res.status(400).json({message: "User already exists", success: false});
        }
        const newUser = new User({name, email, password});
        await newUser.save();
        res.status(201).json({message: "User created successfully", success: true});
    }
    catch(err){
        res.status(500).json({message: "Internal Server Error", err, success: false});
    }
}

module.exports = { signup };

