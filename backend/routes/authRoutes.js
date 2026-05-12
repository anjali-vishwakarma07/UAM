const express = require('express');
const router = express.Router();
const {registerUser,loginUser, verifyEmail} = require('../controllers/authController')

//register route
router.post('/register',registerUser);

//login route
router.post('/login',loginUser);

//email verification route
router.get('/verify/:token',verifyEmail)

module.exports = router;