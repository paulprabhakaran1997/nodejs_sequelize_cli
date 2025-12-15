const OrderModel = require('../models/OrderModel');
const UserModel = require('../models/UserModel');


const createOrder = async (req, res) => {
    try {
        const { orderNumber, userId, totalAmount } = req.body;

        const user = await UserModel.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const newOrder = await OrderModel.create({
            orderNumber,
            userId,
            totalAmount,
        });

        res.status(201).json({ message: 'Order created successfully', data: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error: error.message });
    }
};


const getAllOrders = async (req, res) => {
    try {
        const orders = await OrderModel.findAll({
            include: [
                { model: UserModel, as: 'user', attributes: ['id', 'name', 'email'] }
            ]
        });

        res.status(200).json({ data: orders });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};


const updateOrder = async (req, res) => {
    try {
        const { id, orderNumber, totalAmount } = req.body;

        const order = await OrderModel.findByPk(id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        await order.update({
            orderNumber: orderNumber || order.orderNumber,
            totalAmount: totalAmount || order.totalAmount,
        });

        res.status(200).json({ message: 'Order updated successfully', data: order });
    } catch (error) {
        res.status(500).json({ message: 'Error updating order', error: error.message });
    }
};

module.exports = { createOrder, getAllOrders, updateOrder };
