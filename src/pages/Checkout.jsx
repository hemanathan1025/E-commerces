import React, { useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Chechout = ({ SetOrder }) => {
    const [billingToggle, setBillingToggle] = useState(true);
    const [shippingToggle, setShippingToggle] = useState(false);
    const [paymentToggle, setpaymentToggle] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [billingInfo, setBillingInfo] = useState({
        name: "",
        email: "",
        phone: "",
    });
    const cart = useSelector((state) => state.cart);
    const navigate = useNavigate();
    const [shippingInfo, setShippingInfo] = useState({
        address: "",
        city: "",
        pin: "",
    });

    const handleBillingChange = (e) => {
        const { name, value } = e.target;
        setBillingInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleOrder = () => {
        const newOrder = {
            products: cart.products,
            orderNumber: "123456",
            billingInformation: billingInfo,
            ShippingInformation: shippingInfo,
            paymentMethod,
            totalPrice: cart.totalPrice,
        };
        SetOrder(newOrder);
        navigate("/order-confirmation");
    };

    return (
        <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
            <h3 className="text-2xl font-semibold mb-4">Check Out</h3>
            <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
                <div className="md:w-2/3">
                    <div className="border p-2 mb-6">
                        <div
                            className="flex items-center justify-between"
                            onClick={() => setBillingToggle(!billingToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Billing Information</h3>
                            {billingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${billingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className="block text-gray-700">name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    className="w-full px-3 py-2 border"
                                    value={billingInfo.name}
                                    onChange={handleBillingChange}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Email id</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your Email"
                                    className="w-full px-3 py-2 border"
                                    value={billingInfo.email}
                                    onChange={handleBillingChange}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="enter your number"
                                    className="w-full px-3 py-2 border"
                                    value={billingInfo.phone}
                                    onChange={handleBillingChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border p-2 mb-6">
                        <div
                            className="flex items-center justify-between"
                            onClick={() => setShippingToggle(!shippingToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
                            {shippingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className="block text-gray-700">address</label>
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Enter your address"
                                    className="w-full px-3 py-2 border"
                                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Enter your city"
                                    className="w-full px-3 py-2 border"
                                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Pin code</label>
                                <input
                                    type="text"
                                    name="pin code"
                                    placeholder="enter your pin code"
                                    className="w-full px-3 py-2 border"
                                    onChange={(e) => setShippingInfo({ ...shippingInfo, pin: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border p-2 mb-6">
                        <div
                            className="flex items-center justify-between"
                            onClick={() => setpaymentToggle(!paymentToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
                            {paymentToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
                            <div className="flex items-center mb-2 gap-2">
                                <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                                <label className="block text-gray-700">cash on Delivery</label>
                            </div>

                            <div className="flex items-center mb-2 gap-2">
                                <input type="radio" name="payment" checked={paymentMethod === "dc"} onChange={() => setPaymentMethod("dc")} />
                                <label className="block text-gray-700">Inline payment</label>
                            </div>

                            {paymentMethod === "dc" && (
                                <div className="bg-gray-100 p-4 rounded-lg mb-4">
                                    <h3 className="text-xl font-semibold mb-4">Debit card information</h3>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 font-semibold mb-2">Card Number</label>
                                        <input type="text" placeholder=" enter your card number" className="border p-2 w-full rounded" />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 font-semibold mb-2">Card Holder name</label>
                                        <input type="text" placeholder="enter your Card Holder name" className="border p-2 w-full rounded" />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 font-semibold mb-2">Expire Date</label>
                                        <input type="text" placeholder="enter your Expire Date" className="border p-2 w-full rounded" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">CVV</label>
                                        <input type="text" placeholder="enter your CVV" className="border p-2 w-full rounded" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
                    <h3>Order Summary</h3>
                    {cart.products.map((product) => (
                        <div key={product.cartKey || product.id} className="flex items-center space-x-4 mb-3">
                            <img src={product.image} alt="" className="w-12 h-12" />
                            <div>
                                <h4>{product.name}</h4>
                                {product.selectedWeight ? <p className="text-sm text-gray-500">{product.selectedWeight}</p> : null}
                                <p>
                                    Rs. {product.price} x {product.quantity}
                                </p>
                            </div>
                        </div>
                    ))}
                    <div className="mt-4 flex justify-between font-bold">
                        <span>Total Price:</span>
                        <span>Rs. {cart.totalPrice.toFixed(2)}</span>
                    </div>

                    <button className="w-full bg-red-600 text-white py-2 mt-4 rounded" onClick={handleOrder}>
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chechout;
