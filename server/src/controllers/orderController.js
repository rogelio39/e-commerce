import Order from "../models/Order.js";

export const getOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
};

export const createOrder = async (req, res) => {
    const { orderItems, total } = req.body;

    if (orderItems.length === 0) {
        return res.status(400).json({ message: "No hay productos en la orden" });
    }

    const order = new Order({
        user: req.user._id,
        orderItems,
        total
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
};
