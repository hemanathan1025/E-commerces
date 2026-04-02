import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Emptycart from "../assets/images/Emtycart.png";
import { FaTrashAlt } from "react-icons/fa";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../redux/CartSlice";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import Login from "../components/Login";
import Register from "../components/Register";

const Cart = () => {
    const cart = useSelector((state) => state.cart);
    const currentUser = useSelector((state) => state.auth.currentUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [pendingCheckout, setPendingCheckout] = useState(false);

    useEffect(() => {
        if (!currentUser || !pendingCheckout) return;
        setPendingCheckout(false);
        setIsModelOpen(false);
        navigate("/checkout");
    }, [currentUser, pendingCheckout, navigate]);

    return (
        <>
            <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
            {cart.products.length > 0 ? (
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Your Cart Items</h2>

                    <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
                        <div className="md:w-2/3">
                            <div className="flex justify-between border-b items-center mb-4 text-xs font-bold">
                                <p>PRODUCTS</p>
                                <div className="flex space-x-10">
                                    <p className="text-center mr-7">PRICE</p>
                                    <p className="text-center mr-7">QUANTITY</p>
                                    <p className="text-center">SUBTOTAL</p>
                                    <p className="text-center">REMOVE</p>
                                </div>
                            </div>

                            {cart.products.map((product) => (
                                <div
                                    key={product.cartKey}
                                    className="flex items-center justify-between p-3 border-b"
                                >
                                    <div className="md:flex items-center space-x-4">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-16 h-16 object-contain rounded"
                                        />
                                        <div>
                                            <h3 className="text-lg font-semibold">{product.name}</h3>
                                            {product.selectedWeight ? (
                                                <p className="text-sm text-gray-500">Weight: {product.selectedWeight}</p>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="flex space-x-12 items-center">
                                        <p>Rs. {product.price}</p>

                                        <div className="flex items-center border">
                                            <button
                                                className="text-xl px-2 border-r"
                                                onClick={() => dispatch(decreaseQuantity(product.cartKey))}
                                            >
                                                -
                                            </button>
                                            <p className="px-3">{product.quantity}</p>
                                            <button
                                                className="text-xl px-2 border-l"
                                                onClick={() => dispatch(increaseQuantity(product.cartKey))}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <p>Rs. {(product.quantity * product.price).toFixed(2)}</p>

                                        <button
                                            className="text-red-500 hover:text-red-700"
                                            onClick={() => dispatch(removeFromCart(product.cartKey))}
                                        >
                                            <FaTrashAlt />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
                            <h3 className="text-sm font-semibold mb-5">Cart Total</h3>

                            <div className="flex justify-between mb-5 border-b pb-1">
                                <span className="text-sm">Total Items:</span>
                                <span>{cart.totalQuantity}</span>
                            </div>

                            <div className="flex justify-between mb-4 font-bold">
                                <span>Total Price:</span>
                                <span>Rs. {cart.totalPrice.toFixed(2)}</span>
                            </div>

                            <button
                                className="w-full bg-red-600 text-white py-2 mt-4 rounded hover:bg-red-800"
                                onClick={() => {
                                    if (!currentUser) {
                                        setIsLogin(true);
                                        setIsModelOpen(true);
                                        setPendingCheckout(true);
                                        return;
                                    }
                                    navigate("/checkout");
                                }}
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex justify-center pt-5">
                    <img src={Emptycart} alt="empty cart" className="h-96" />
                </div>
            )}
            </div>

            {isModelOpen && (
                <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
                    {isLogin ? (
                        <Login
                            openSignUp={() => setIsLogin(false)}
                            closeModal={() => setIsModelOpen(false)}
                            showToast={() => {}}
                        />
                    ) : (
                        <Register
                            openLogin={() => setIsLogin(true)}
                            closeModal={() => setIsModelOpen(false)}
                            showToast={() => {}}
                        />
                    )}
                </Modal>
            )}
        </>
    );
};

export default Cart;
