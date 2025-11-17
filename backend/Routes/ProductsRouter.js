const ensureAuthenticated = require('../Middlewares/Auth');

const router = require('express').Router();

router.get('/', ensureAuthenticated, (req, res)=>{
    res.status(200).json([
        {
            name: "Mobile",
            price: 54000
        },
        {
            name: "Laptop",
            price: 80000
        }
    ])
});

module.exports = router