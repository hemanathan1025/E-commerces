import { useEffect, useRef, useState } from "react";
import { FaHeart, FaStar, FaChevronDown } from "react-icons/fa";
import { addToCart } from "../redux/CartSlice";
import { toggleWishlist } from "../redux/WishlistSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ToastMessage from "./ToastMessage";

const Productcart = ({ product }) => {
    const dispatch = useDispatch();
    const isWishlisted = useSelector((state) =>
        state.wishlist.products.some((item) => item.id === product.id)
    );
    const productName = product.name || product.title;
    const weightOptions = product.weights?.length ? product.weights : ["Standard"];
    const [selectedWeight, setSelectedWeight] = useState(weightOptions[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [toast, setToast] = useState({
        message: "",
        position: "center",
    });
    const toastTimeoutRef = useRef(null);
    const dropdownRef = useRef(null);

    const showToast = (message, position) => {
        if (toastTimeoutRef.current) {
            clearTimeout(toastTimeoutRef.current);
        }

        setToast({ message, position });
        toastTimeoutRef.current = setTimeout(() => {
            setToast((currentToast) => ({
                ...currentToast,
                message: "",
            }));
        }, 2000);
    };

    useEffect(() => {
        return () => {
            if (toastTimeoutRef.current) {
                clearTimeout(toastTimeoutRef.current);
            }
        };
    }, []);

    const handleAddToCart = (e) => {
        e.stopPropagation();
        e.preventDefault();

        dispatch(
            addToCart({
                ...product,
                selectedWeight,
            })
        );
        showToast("Added to cart", "center");
    };

    const handleToggleWishlist = (e) => {
        e.stopPropagation();
        e.preventDefault();

        dispatch(toggleWishlist(product));
        showToast(
            isWishlisted
                ? "Product removed from wishlist"
                : "Product added to wishlist",
            "center"
        );
    };

    return (
        <>
            <ToastMessage message={toast.message} position={toast.position} />
            <Link to={`/product/${product.id}`} className="group/card block h-full">
                <div className="relative h-full cursor-pointer overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-red-50 via-orange-50 to-white" />

                    <button
                        type="button"
                        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                        className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition-all duration-300 ${isWishlisted
                                ? "translate-y-0 border-red-100 text-red-500 opacity-100"
                                : "-translate-y-2 border-gray-200 text-gray-400 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 hover:text-red-500"
                            }`}
                        onClick={handleToggleWishlist}
                    >
                        <FaHeart className="text-lg" />
                    </button>

                    <div className="relative mb-4 flex h-56 items-center justify-center rounded-2xl bg-white/90 p-4 backdrop-blur">
                        <img
                            src={product.image}
                            alt={productName}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover/card:scale-105"
                        />
                    </div>

                    <div className="relative pb-16">
                        <h3 className="text-lg font-semibold text-gray-900">{productName}</h3>
                        <p className="mt-3 text-lg font-bold text-gray-900">Rs. {product.price}</p>

                        <div className="mt-3 flex items-center gap-1">
                            <FaStar className="text-yellow-500" />
                            <FaStar className="text-yellow-500" />
                            <FaStar className="text-yellow-500" />
                            <FaStar className="text-yellow-500" />
                        </div>

                        <div className="mt-4">
                            <label
                                htmlFor={`weight-${product.id}`}
                                className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500"
                            >
                                Choose Weight
                            </label>

                            {/* Redesigned Dropdown - Shows list above, with checkmark, centered options */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setIsDropdownOpen(!isDropdownOpen);
                                    }}
                                    className="w-full flex items-center justify-between rounded-2xl border border-orange-200 bg-[linear-gradient(135deg,rgba(255,237,213,0.85),rgba(255,255,255,0.98))] px-5 py-3 text-left text-sm font-semibold text-gray-700 shadow-[0_12px_26px_-20px_rgba(249,115,22,0.9)] transition-all hover:shadow-md"
                                >
                                    <div className="flex items-center gap-3">
                                        <span>{selectedWeight}</span>
                                    </div>
                                    <FaChevronDown
                                        className={`text-orange-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>

                                {/* Dropdown List - Shown ABOVE the select box */}
                                {isDropdownOpen && (
                                    <div
                                        className="absolute bottom-full left-0 right-0 z-[9999] mb-2 overflow-hidden rounded-2xl border border-orange-200 bg-white py-1 shadow-2xl"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {weightOptions.map((weight) => (
                                            <div
                                                key={weight}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setSelectedWeight(weight);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`flex items-center justify-center px-5 py-3 text-sm font-semibold text-gray-700 transition-all cursor-pointer ${selectedWeight === weight
                                                        ? "bg-orange-600 text-white"
                                                        : ""
                                                    }`}
                                            >
                                                {selectedWeight === weight && (
                                                    <span className="mr-2 text-lg leading-none">✓</span>
                                                )}
                                                {weight}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="group/cart absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-base text-white transition-all duration-300 hover:w-32 hover:bg-red-700"
                        onClick={handleAddToCart}
                    >
                        <span className="text-2xl leading-none group-hover/cart:hidden">+</span>
                        <span className="hidden group-hover/cart:block">Add to Cart</span>
                    </button>
                </div>
            </Link>
        </>
    );
};

export default Productcart;
