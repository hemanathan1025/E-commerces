import { FaCarSide, FaHeart, FaQuestion, FaChevronDown } from "react-icons/fa";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart } from "../redux/CartSlice";
import { toggleWishlist } from "../redux/WishlistSlice";
import ProductShowcase from "./ProductShowcase";
import ToastMessage from "./ToastMessage";
import { createPortal } from "react-dom";

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const productId = parseInt(id, 10);
    const products = useSelector((state) => state.product.products);
    const isWishlisted = useSelector((state) =>
        state.wishlist.products.some((item) => item.id === productId)
    );

    const [quantity, setQuantity] = useState(1);
    const [selectedWeight, setSelectedWeight] = useState("");
    const [toastMessage, setToastMessage] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toastTimeoutRef = useRef(null);
    const dropdownRef = useRef(null);

    const product = products.find((item) => item.id === productId) || null;
    const relatedProducts = products
        .filter((item) => item.id !== productId)
        .slice(0, 4);

    const weightOptions = useMemo(() => {
        if (product?.weights?.length) return product.weights;
        return ["Standard"];
    }, [product?.weights]);

    // Keep the dropdown controlled and in-sync with product changes.
    useEffect(() => {
        if (!selectedWeight || !weightOptions.includes(selectedWeight)) {
            setSelectedWeight(weightOptions[0] || "Standard");
        }
    }, [productId, selectedWeight, weightOptions]);

    if (!product) {
        return <div className="container mx-auto py-8 px-4 md:px-16 lg:px-24">Loading...</div>;
    }

    const productName = product.name || product.title;

    const showToast = (message) => {
        if (toastTimeoutRef.current) {
            clearTimeout(toastTimeoutRef.current);
        }
        setToastMessage(message);
        toastTimeoutRef.current = setTimeout(() => {
            setToastMessage("");
        }, 2000);
    };

    // Click Outside & Escape Handler
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsDropdownOpen(false);
            }
        };

        const handleEsc = (e) => {
            if (e.key === "Escape") setIsDropdownOpen(false);
        };

        if (isDropdownOpen) {
            document.addEventListener("click", handleClickOutside);
            document.addEventListener("keydown", handleEsc);
        }

        return () => {
            document.removeEventListener("click", handleClickOutside);
            document.removeEventListener("keydown", handleEsc);
        };
    }, [isDropdownOpen]);

    // Toast cleanup
    useEffect(() => {
        return () => {
            if (toastTimeoutRef.current) {
                clearTimeout(toastTimeoutRef.current);
            }
        };
    }, []);

    const handleAddToCart = () => {
        for (let index = 0; index < quantity; index += 1) {
            dispatch(
                addToCart({
                    ...product,
                    selectedWeight,
                })
            );
        }
        showToast("Product added to cart successfully");
    };

    const handleToggleWishlist = () => {
        dispatch(toggleWishlist(product));
        showToast(
            isWishlisted
                ? "Product removed from wishlist"
                : "Product added to wishlist"
        );
    };

    return (
        <div className="container mx-auto py-8 px-4 md:px-16 lg:px-24">
            <ToastMessage message={toastMessage} position="center" />
            <div className="flex flex-col md:flex-row gap-x-16">
                <div className="md:w-1/2 py-4 shadow-md md:px-8 h-96 flex justify-center">
                    <img src={product.image} alt={productName} className="h-full object-contain" />
                </div>

                <div className="md:w-1/2 p-4 shadow-md md:p-16 flex flex-col items-center gap-y-4">
                    <div className="flex justify-between w-full">
                        <h2 className="text-3xl font-semibold mb-2">{productName}</h2>
                        <button
                            type="button"
                            className={`flex items-center justify-center border w-9 h-9 rounded-full transition duration-300 ${
                                isWishlisted
                                    ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                                    : "border-gray-200 bg-white text-gray-700 hover:border-rose-200 hover:text-rose-500"
                            }`}
                            onClick={handleToggleWishlist}
                        >
                            <FaHeart className="text-sm" />
                        </button>
                    </div>
                    <p className="text-xl font-semibold text-gray-500 mb-4">Rs. {product.price}</p>

                    {/* Fixed Weight Dropdown - Now properly selects 2kg, 1kg, etc. */}
                    <div className="flex items-center gap-x-4 w-full">
                        <label htmlFor="weight" className="font-medium w-20 text-gray-700">Weight:</label>
                        <div className="relative flex-1 max-w-[180px]" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsDropdownOpen((prev) => !prev);
                                }}
                                className="w-full flex items-center justify-between bg-white border border-orange-200 rounded-2xl px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm focus:outline-none focus:border-orange-400 transition-all cursor-pointer"
                            >
                                <span>{selectedWeight}</span>
                                <FaChevronDown
                                    className={`text-orange-500 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
                                />
                            </button>

                            {/* Dropdown via Portal - Opens Above */}
                            {isDropdownOpen &&
                                createPortal(
                                    <div
                                        className="fixed z-[9999] w-[180px] overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-2xl"
                                        style={{
                                            top: dropdownRef.current
                                                ? `${dropdownRef.current.getBoundingClientRect().top - 8}px`
                                                : "0px",
                                            left: dropdownRef.current
                                                ? `${dropdownRef.current.getBoundingClientRect().left}px`
                                                : "0px",
                                        }}
                                    >
                                        {weightOptions.map((weight) => {
                                            const isSelected = selectedWeight === weight;
                                            return (
                                                <div
                                                    key={weight}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedWeight(weight);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`flex items-center justify-center px-5 py-3 text-sm font-semibold cursor-pointer transition-all ${
                                                        isSelected
                                                            ? "bg-orange-600 text-white"
                                                            : "text-gray-700"
                                                    }`}
                                                >
                                                    {isSelected && (
                                                        <span className="mr-2 text-lg leading-none">✓</span>
                                                    )}
                                                    {weight}
                                                </div>
                                            );
                                        })}
                                    </div>,
                                    document.body
                                )}
                        </div>
                    </div>

                    {/* Quantity Box */}
                    {/* <div className="flex items-center gap-x-4 w-full">
                        <label htmlFor="quantity" className="font-medium w-20 text-gray-700">Quantity:</label>
                        <div className="flex items-center border border-orange-200 rounded-2xl overflow-hidden shadow-sm max-w-[140px]">
                            <button
                                type="button"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="w-10 h-11 flex items-center justify-center text-xl font-light text-gray-500 hover:bg-orange-50 active:bg-orange-100 transition-colors"
                            >
                                −
                            </button>
                            <input
                                id="quantity"
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                                className="w-14 text-center bg-transparent font-semibold text-gray-800 focus:outline-none text-lg"
                            />
                            <button
                                type="button"
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-10 h-11 flex items-center justify-center text-xl font-light text-gray-500 hover:bg-orange-50 active:bg-orange-100 transition-colors"
                            >
                                +
                            </button>
                        </div>
                    </div> */}

                    <div className="flex w-full flex-col gap-3 sm:flex-row">
                        <button
                            className="w-full rounded bg-red-600 px-6 py-2 text-white transition duration-300 hover:bg-red-800"
                            onClick={handleAddToCart}
                        >
                            Add To Cart
                        </button>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-xl font-bold mb-2">Product Description</h3>
                        <p className="text-gray-600">
                            {product.description || "Product description will go here. This is a sample description for the product."}
                        </p>
                    </div>

                    <div className="flex flex-col gap-y-4 mt-4 w-full">
                        <p className="flex items-center">
                            <FaCarSide className="mr-2" />
                            Delivery & Return
                        </p>
                        <p className="flex items-center">
                            <FaQuestion className="mr-2" />
                            Ask a Question
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-14">
                <ProductShowcase
                    title="More"
                    accent="Products"
                    badge="You May Also Like"
                    description="Explore a few more picks that pair well with the product you're viewing."
                    products={relatedProducts}
                />
            </div>
        </div>
    );
};

export default ProductDetail;