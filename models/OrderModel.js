const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const UserModel = require('./UserModel');

const OrderModel = sequelize.define(
    'Order',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        orderNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: UserModel,
                key: 'id',
            },
        },

        totalAmount: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
    },
    {
        tableName: 'Orders',
        timestamps: true,
    }
);

UserModel.hasMany(OrderModel, { foreignKey: 'userId', as: 'orders' });
OrderModel.belongsTo(UserModel, { foreignKey: 'userId', as: 'user' });

module.exports = OrderModel;
