const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // your DB connection

const UserModel = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        tableName: 'Users',   // ensures correct table mapping
        timestamps: true,     // enables createdAt + updatedAt
    }
);

module.exports = UserModel;
