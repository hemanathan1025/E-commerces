import React from "react";
import { useNavigate } from "react-router-dom";

const Order = ({ order }) => {
    const navigate = useNavigate();

    if (!order) {
        return <h2 className="text-center mt-10">No Order Found</h2>;
    }

    return (
        <div className="container mx-auto py-8 px-14 md:px-16 lg:px-24">
            <h2 className="text-2xl font-semibold mb-4">Thank you for your Order</h2>
            <p>Your order has been placed successfully. You will receive an email confirmation.</p>

            <div className="mt-6 rounded-lg border bg-gray-100 p-4">
                <h3 className="mb-2 text-lg font-semibold">Order summary</h3>

                <p>Order number : {order.orderNumber}</p>

                <div className="mt-4">
                    <h2 className="mb-2 text-md font-semibold">Billing Information</h2>
                    <p>Name: {order.billingInformation?.name || "N/A"}</p>
                    <p>Email: {order.billingInformation?.email || "N/A"}</p>
                    <p>Phone: {order.billingInformation?.phone || "N/A"}</p>
                </div>

                <div className="mt-4">
                    <h2 className="mb-2 text-md font-semibold">Shipping Information</h2>
                    <p>Address: {order.ShippingInformation?.address || "N/A"}</p>
                    <p>City: {order.ShippingInformation?.city || "N/A"}</p>
                    <p>Pin: {order.ShippingInformation?.pin || "N/A"}</p>
                </div>

                <div className="mt-4">
                    <h2 className="mb-2 text-md font-semibold">Payment Method</h2>
                    <p>{order.paymentMethod === "dc" ? "Online Payment" : "Cash on Delivery"}</p>
                </div>

                <div className="mt-4">
                    <h3 className="mb-2 text-md font-semibold">Item Ordered</h3>

                    {order.products?.map((product, index) => (
                        <div key={index} className="mt-2 flex justify-between">
                            <p>{product.name} (x {product.quantity})</p>
                            <p>Rs. {product.price * product.quantity}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex justify-between">
                    <span>Total price :</span>
                    <span className="font-semibold">Rs. {order.totalPrice?.toFixed(2)}</span>
                </div>

                <div className="mt-6">
                    <button className="bg-green-500 px-4 py-2 text-white hover:bg-green-600">
                        Order Tracking
                    </button>

                    <button
                        className="ml-4 bg-red-600 px-4 py-2 text-white hover:bg-red-800"
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Order;
