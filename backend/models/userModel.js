const db = require('../config/db');

const createUser = (userData, callback)=>{
    const sql = `INSERT INTO users (first_name, last_name, email, password, verification_token) VALUES (?,?,?,?,?)`;

    db.query(sql,[
        userData.firstName,
        userData.lastName,
        userData.email,
        userData.password,
        userData.verificationToken,
    ], callback);
};

const findUserByEmail = (email,callback)=>{
    const sql = `SELECT * FROM users WHERE email=?`;

    db.query(sql,[email],callback);
};

module.exports = {createUser,findUserByEmail};