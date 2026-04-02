import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaSearch, FaShoppingCart, FaUser, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Modal from "./Modal";
import ToastMessage from "./ToastMessage";
import { clearCurrentUser } from "../redux/AuthSlice";
import { setCartState } from "../redux/CartSlice";
import { setSearchTerm } from "../redux/ProductSlice";
import { setWishlistState } from "../redux/WishlistSlice";
import { loadPersistedState } from "../redux/localStorage";
import Logo from "../assets/images/logo.webp";

const getUserInitials = (name = "") => {
    const words = name
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    return words.slice(0, 2).map((word) => word[0]?.toUpperCase()).join("") || "U";
};

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [toastMessage, setToastMessage] = useState("");
    const toastTimeoutRef = useRef(null);
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const totalWishlistItems = useSelector((state) => state.wishlist.totalQuantity);
    const currentUser = useSelector((state) => state.auth.currentUser);
    const [searchValue, setSearchValue] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const userInitials = getUserInitials(currentUser?.name);

    const closeModal = () => setIsModelOpen(false);

    const openSignUp = () => {
        setIsLogin(false);
        setIsModelOpen(true);
    };

    const openLogin = () => {
        setIsLogin(true);
        setIsModelOpen(true);
    };

    const handleLogout = () => {
        dispatch(clearCurrentUser());

        const guestCommerceState = loadPersistedState();
        dispatch(setCartState(guestCommerceState.cart));
        dispatch(setWishlistState(guestCommerceState.wishlist));
    };

    useEffect(() => {
        return () => {
            if (toastTimeoutRef.current) {
                clearTimeout(toastTimeoutRef.current);
            }
        };
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchValue.trim()) {
            dispatch(setSearchTerm(searchValue));
            navigate("/shop");
        }
        setSearchValue("");
    };

    const clearSearch = () => {
        setSearchValue("");
        dispatch(setSearchTerm(""));
    };

    const showToast = (message) => {
        setToastMessage(message);

        if (toastTimeoutRef.current) {
            clearTimeout(toastTimeoutRef.current);
        }

        toastTimeoutRef.current = setTimeout(() => {
            setToastMessage("");
        }, 2000);
    };

    return (
        <>
            <ToastMessage message={toastMessage} />
            <nav className="sticky top-0 z-50 border-b border-black/10 bg-white/90 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.45)] backdrop-blur-md">
                <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-6 lg:px-8">
                    <div className="flex items-center justify-between">

                        {/* Logo + Navigation Links */}
                        <div className="flex items-center gap-8">
                            <Link
                                to="/"
                                className="flex items-center gap-3 text-xl font-semibold tracking-tight text-black md:text-2xl"
                            >
                                <img
                                    src={Logo}
                                    alt="ShopEase logo"
                                    className="h-9 w-9 rounded-full object-cover shadow-sm ring-1 ring-black/10"
                                />
                                ShopEase
                            </Link>

                            {/* Home & Shop - Visible near Logo */}
                            <div className="md:flex items-center gap-8">
                                <Link 
                                    to="/" 
                                    className="text-sm font-medium mr-6 ml-2 sm:mr-0 sm:ml-0  text-gray-700 hover:text-black transition-colors"
                                >
                                    Home
                                </Link>
                                <Link 
                                    to="/shop" 
                                    className="text-sm font-medium mr-6 ml-2 sm:mr-0 sm:ml-0  text-gray-700 hover:text-black transition-colors"
                                >
                                    Shop
                                </Link>
                            </div>
                        </div>

                        {/* Search Bar - Centered on larger screens */}
                        <div className="flex-1 max-w-md mx-6 hidden md:block">
                            <form onSubmit={handleSearchSubmit} className="group relative">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    className="w-full rounded-full border border-gray-200 bg-white py-3 pl-5 pr-12 text-sm text-gray-800 shadow-sm outline-none transition duration-300 placeholder:text-gray-400 focus:border-red-300 focus:shadow-md"
                                />
                                <button
                                    type="button"
                                    onClick={clearSearch}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {searchValue ? <FaTimes size={18} /> : <FaSearch size={18} />}
                                </button>
                            </form>
                        </div>

                        {/* Right Side - Icons */}
                        <div className="flex items-center gap-5 md:gap-6">
                            {/* Wishlist */}
                            <Link
                                to="/wishlist"
                                className="relative text-gray-700 hover:text-rose-500 transition-colors"
                            >
                                <FaHeart className="text-2xl" />
                                {totalWishlistItems > 0 && currentUser && (
                                    <span className="absolute -right-2 -top-3 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                                        {totalWishlistItems}
                                    </span>
                                )}
                            </Link>

                            {/* Cart */}
                            <Link
                                to="/cart"
                                className="relative text-gray-700 hover:text-red-500 transition-colors"
                            >
                                <FaShoppingCart className="text-2xl" />
                                {totalQuantity > 0 && currentUser && (
                                    <span className="absolute -right-2 -top-3 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                                        {totalQuantity}
                                    </span>
                                )}
                            </Link>

                            {/* User Section */}
                            {currentUser ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-500 via-orange-500 to-amber-400 text-xs font-bold text-white shadow ring-2 ring-red-100"
                                    >
                                        {userInitials}
                                    </button>

                                    {isDropdownOpen && (
                                        <div className="absolute right-0 mt-2 w-32 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                            <button
                                                onClick={() => {
                                                    handleLogout();
                                                    setIsDropdownOpen(false);
                                                }}
                                                className="block w-full px-4 py-2 text-left text-sm hover:bg-red-50 hover:text-red-600"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    {/* Mobile User Icon */}
                                    <button
                                        onClick={openLogin}
                                        className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                                    >
                                        <FaUser />
                                    </button>

                                    {/* Desktop Login Button */}
                                    <button
                                        onClick={openLogin}
                                        className="hidden md:block rounded-full border border-red-200 bg-white px-6 py-2 text-sm font-medium text-red-600 hover:border-red-500 hover:bg-red-50 transition-all"
                                    >
                                        Login
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile Search Bar */}
                    <div className="mt-4 md:hidden">
                        <form onSubmit={handleSearchSubmit} className="group relative">
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                className="w-full rounded-full border border-gray-200 bg-white py-3 pl-5 pr-12 text-sm text-gray-800 shadow-sm outline-none transition duration-300 placeholder:text-gray-400 focus:border-red-300"
                            />
                            <button
                                type="button"
                                onClick={clearSearch}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {searchValue ? <FaTimes size={18} /> : <FaSearch size={18} />}
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            {isModelOpen && (
                <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
                    {isLogin ? (
                        <Login openSignUp={openSignUp} closeModal={closeModal} showToast={showToast} />
                    ) : (
                        <Register openLogin={openLogin} closeModal={closeModal} showToast={showToast} />
                    )}
                </Modal>
            )}
        </>
    );
};

export default Navbar;
