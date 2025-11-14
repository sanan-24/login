const router = require("express").Router();
const { signupValidation, loginValidation } = require("../Middlewares/AuthValidation");
const {signup}  = require("../Controllers/AuthController");
router.post("/login", (req, res)=>{
    res.send("Login route");
});

router.post("/signup", signupValidation, signup,  (req, res)=>{
    res.send("Signup route");
})
module.exports = router;