const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const UserModel = require('../models/UserModel');



const LoginHistoryModel = sequelize.define(
    'LoginHistory',
    {
        id : {
            type : DataTypes.INTEGER,
            primaryKey : true,
            autoIncrement : true
        },
        userId : {
            type : DataTypes.INTEGER,
            allowNull : false,
            references : {
                model : UserModel,
                key : 'id'
            }
        }
    },
    {
        tableName : 'LoginHistorys',
        timestapms : true
    }
)


UserModel.hasMany(LoginHistoryModel, { foreignKey : 'userId', as: "loginhistorys" })
LoginHistoryModel.belongsTo(UserModel, { foreignKey : 'userId', as: 'user' });


module.exports = LoginHistoryModel