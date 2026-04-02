import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCurrentUser } from "../redux/AuthSlice";
import { setCartState } from "../redux/CartSlice";
import { setWishlistState } from "../redux/WishlistSlice";
import { loadPersistedState, registerStoredUser } from "../redux/localStorage";

const Register = ({ openLogin, closeModal, showToast }) => {
    const dispatch = useDispatch();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMessage("");

        const result = registerStoredUser({
            name,
            email,
            password,
        });

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        dispatch(setCurrentUser(result.user));

        const commerceState = loadPersistedState(result.user);
        dispatch(setCartState(commerceState.cart));
        dispatch(setWishlistState(commerceState.wishlist));

        closeModal();
        showToast?.(`Account created successfully for ${result.user.name}.`);
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
                Create Account
            </h2>
            <p className="mb-8 text-center text-gray-500">
                Save your account in this browser and keep your own cart and wishlist
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Full Name
                    </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 transition duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="John Doe"
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 transition duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 transition duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Create a password"
                        required
                    />
                    <p className="mt-1 text-xs text-gray-500">
                        Must be at least 6 characters
                    </p>
                </div>

                {errorMessage && (
                    <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                        {errorMessage}
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full rounded-lg bg-red-600 py-2.5 font-semibold text-white shadow-md transition duration-200 hover:bg-red-700 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                    Sign Up
                </button>
            </form>

            <div className="mt-6 text-center">
                <span className="text-gray-600">Already have an account? </span>
                <button
                    type="button"
                    onClick={openLogin}
                    className="font-semibold text-red-600 transition hover:text-red-800 hover:underline"
                >
                    Login
                </button>
            </div>
        </div>
    );
};

export default Register;
