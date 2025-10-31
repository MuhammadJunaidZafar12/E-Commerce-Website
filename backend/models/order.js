import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
    {
        userId: { type: String, required: true, },
        customerId: { type: String, },
        paymentIntentId: { type: String, },
        products: [],
        subTotal: { type: Number, required: true, },
        total: { type: Number, required: true, },
        shipping: { type: Object, required: true, },
        delivry_status: { type: String, default: "pending", },
        payment_status: { type: String, required: true, },
    },
    {timestamps: true}
);


const Order = mongoose.model("Order", orderSchema)

export default Order;