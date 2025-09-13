import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderItems: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
            quantity: { type: Number, required: true }
        }
    ],
    total: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    paidAt: Date
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
