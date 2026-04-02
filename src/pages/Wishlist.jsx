import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Productcart from "../components/Productcart";

const Wishlist = () => {
    const wishlistProducts = useSelector((state) => state.wishlist.products);

    return (
        <div className="bg-gray-50">
            <div className="py-16 text-black">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">Your Wishlist</h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
                        Save the products you love and come back to them anytime.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                {wishlistProducts.length > 0 ? (
                    <>
                        <div className="mb-8 flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
                                    Saved Products
                                </h2>
                                <div className="mt-1 h-0.5 w-16 rounded-full bg-red-600"></div>
                            </div>
                            <p className="text-sm text-gray-500">
                                {wishlistProducts.length} item
                                {wishlistProducts.length > 1 ? "s" : ""} in your wishlist
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {wishlistProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="transform transition-all duration-300 hover:-translate-y-1"
                                >
                                    <Productcart product={product} />
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center shadow-sm">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Your wishlist is empty
                        </h2>
                        <p className="mt-3 text-gray-500">
                            Hover the heart icon on any product card to save it here.
                        </p>
                        <Link
                            to="/shop"
                            className="mt-6 inline-flex rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                        >
                            Explore Products
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
