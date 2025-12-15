const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/UserModel');
const LoginHitsoryModel = require("../models/LoginHistoryModel")
const { sequelize } = require('../config/db')


const login = async(req, res) =>{
    try {
        const t = await sequelize.transaction();
        console.log("Req Body = ", req.body)
        const { email, password } = req.body;

        const user = await UserModel.findOne({ where : {email} });

        if(!user){
            return res.status(401).json({ message : 'Invalid Email' })
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({ message: 'Invalid Password' });
        }

        const accessToken = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        )

        await LoginHitsoryModel.create({
            userId : user.id
        })

        await t.commit()

        res.status(200).json({
            "message" : "Logged in Success",
            "token" : accessToken,
            "data" : user
        })

    } catch (error) {
        console.log("Login Error - ",error)
        res.status(400).json({
            "message" : "Logged in Failed",
            "erro_message" : error
        })
    }
}


module.exports = {
    login
}