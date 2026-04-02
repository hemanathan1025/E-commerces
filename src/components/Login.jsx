import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCurrentUser } from "../redux/AuthSlice";
import { setCartState } from "../redux/CartSlice";
import { setWishlistState } from "../redux/WishlistSlice";
import { loadPersistedState, loginStoredUser } from "../redux/localStorage";

const Login = ({ openSignUp, closeModal, showToast }) => {
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMessage("");

        const normalizedEmail = email.trim().toLowerCase();
        const trimmedPassword = password.trim();

        if (!normalizedEmail || !trimmedPassword) {
            setErrorMessage("Please fill in all fields.");
            return;
        }

        try {
            setIsSubmitting(true);

            const result = loginStoredUser({
                email: normalizedEmail,
                password: trimmedPassword,
            });

            if (!result.success || !result.user) {
                setErrorMessage(result.message || "Unable to login. Please try again.");
                return;
            }

            dispatch(setCurrentUser(result.user));

            const commerceState = loadPersistedState(result.user);
            dispatch(setCartState(commerceState.cart));
            dispatch(setWishlistState(commerceState.wishlist));

            setEmail("");
            setPassword("");
            closeModal?.();
            showToast?.(`Welcome back, ${result.user.name}!`);
        } catch (error) {
            setErrorMessage("Something went wrong during login. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mx-auto flex w-full min-h-[420px] max-w-md flex-col justify-center">
            <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
                Welcome Back
            </h2>
            <p className="mb-8 text-center text-gray-500">
                Sign in with the account saved in this browser
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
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
                        autoComplete="email"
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
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />
                </div>

                {errorMessage && (
                    <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                        {errorMessage}
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full rounded-lg bg-red-600 py-2.5 font-semibold text-white shadow-md transition duration-200 hover:bg-red-700 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Logging in..." : "Login"}
                </button>
            </form>

            <div className="mt-6 text-center">
                <span className="text-gray-600">Don&apos;t have an account? </span>
                <button
                    type="button"
                    onClick={openSignUp}
                    className="font-semibold text-red-600 transition hover:text-red-800 hover:underline"
                >
                    Sign up
                </button>
            </div>
        </div>
    );
};

export default Login;
