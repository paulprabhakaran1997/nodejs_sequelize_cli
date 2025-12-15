const UserModel = require('../models/UserModel');
const bcrypt = require('bcrypt');
const { where, fn } = require('sequelize');


const getAllUsers = async(req, res) =>{
    let data = []
    try {
        data = await UserModel.findAll();
    } catch (error) {
        console.log("Get User Data Error ", error.message)
        data = []
    }

    res.status(201).json({'data' : data})
}


const createUser = async(req, res) =>{
    try {
        const { name, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const ex_user = await UserModel.findOne({ where: where(fn('LOWER', col('email')), email.toLowerCase()) });

        if (ex_user) {
            return res.status(400).json({ 'message': `Email ${email} already exist !!!!` });
        }

        const newUser = await UserModel.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({ message: 'User created successfully', data: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
}


const updateUser = async (req, res) => {
    try {
        const { id, name, email, password } = req.body;

        const user = await UserModel.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const ex_user = await UserModel.findOne({
            where: {
                [Op.and]: [
                    where(fn('LOWER', col('email')), email.toLowerCase()),
                    {
                        id: {
                            [Op.ne]: id
                        }
                    }
                ]
            }
        });

        if (ex_user) {
            return res.status(400).json({ 'message': `Email ${email} already exist !!!!` });
        }

        let hashedPassword;
        if (password) {
            const salt = await bcrypt.genSalt(10);
            hashedPassword = await bcrypt.hash(password, salt);
        }

        await user.update({
            name: name || user.name,
            email: email || user.email,
            password: hashedPassword || user.password,
        });

        res.status(200).json({ message: 'User updated successfully', data: user });
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};


module.exports = {
    getAllUsers,
    createUser,
    updateUser
}