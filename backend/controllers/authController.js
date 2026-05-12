const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {createUser, findUserByEmail} = require('../models/userModel');
require('dotenv').config();
const crypto = require('crypto');
const db = require('../config/db')
const transporter = require('../config/mailer');
const { log } = require('console');

//register 
const registerUser = async(req,res)=>{
    try{
        const{firstName, lastName, email, password} = req.body;

        //check if email exists
        findUserByEmail(email,async(err,result)=>{
            if(err){
                return res.status(500).json({message:'Database Error'});
            }

            //email already exists
            if(result.length>0){
                return res.status(400).json({message:'Email already registered'});
            }

            //hash password
            const saltRound = 10;
            const hashedPassword = await bcrypt.hash(password,saltRound);

            //generate token
            const verificationToken = crypto.randomBytes(32).toString('hex');

            //create user object
            const userData={
                firstName,
                lastName,
                email,
                password:hashedPassword,
                verificationToken:verificationToken,
            };

            //debug
            //console.log(`User Data: ${userData}`);
            
            //save user
            createUser(userData,async(err,result)=>{
                if(err){
                    return res.status(500).json({message:'Registration Failed'});
                }

                //return res.status(201).json({message:'User Registered Successfully'});
                //after registration verification link generation
                const verificationLink = `http://localhost:5000/api/auth/verify/${verificationToken}`;
                await transporter.sendMail({
                    from:process.env.EMAIL_USER,
                    to:email,

                    subject:'Verify  Your Email',
                    html:`<h2>Email Verification</h2>
                    <p> Click below link to verify email</p>
                    <a href="${verificationLink}"> Verify Email </a>
                    `,
                });
                
                return res.status(201).json({message:`Registration successful. Please verify your email.`})
            });
        });
    }

    catch(error){
        console.log(error);
        res.status(500).json({message:'Server Error'});
    }
}


//login
const loginUser = async(req,res)=>{
    try{
        const {email,password} = req.body;

        //find user
        findUserByEmail(email,async(err,result)=>{
            if(err)
                return res.status(500).json({message:'Database error'});

            //user not found
            if(result.length===0)
                return res.status(400).json({message:'Email not registered'});

            const user = result[0];

            //check if user is verified or not
            if(!user.is_verified){
                return res.status(400).json({message:`Please verify your email first.`});
            }

            //compare password
            const isMatch = await bcrypt.compare(password,user.password);

            //wrong match
            if(!isMatch)
                return res.status(400).json({message:'Invalid Password'});


            //create jwt token
            const token = jwt.sign({
                id:user.id,
                email:user.email,
            },process.env.JWT_SECRET_KEY,{expiresIn:'1d'} );

            //success response
            return res.status(200).json({message:'Login Successful',token,});
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json({message:'Server Error'});
    }
}

//function for verification
const verifyEmail = (req,res)=>{
    const token = req.params.token;

    const sql= `
    UPDATE users SET is_verified = true, verification_token = NULL 
    WHERE verification_token = ?
    `;

    db.query(
        sql,[token],(err,result)=>{
            if(err){
                return res.send(`Verification failed.`);
            }

            if(result.affectedRows === 0){
                return res.send(`Invalid Token`);
            }

            res.send('Email Verified successfully.');
        }
    );
};

module.exports = {registerUser,loginUser,verifyEmail};