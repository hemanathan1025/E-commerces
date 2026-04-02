import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductShowcase from "../components/ProductShowcase";

const Shop = ({ embedded = false }) => {
    const products = useSelector((state) => state.product);
    const availableCategories = ["All", "Vegetables", "Fruits"];
    const [activeCategory, setActiveCategory] = useState("All");
    const searchTerm = (products.searchTerm || "").trim().toLowerCase();

    const visibleProducts = (products.products || []).filter((product) => {
        const matchesCategory = activeCategory === "All" ? true : product.category === activeCategory;
        const matchesSearch = searchTerm === ""
            ? true
            : product.name.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    if (!products.products || products.products.length === 0) {
        return (
            <div className="container mx-auto py-12 text-center">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-8"></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="bg-gray-200 rounded-2xl h-64 animate-pulse"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50">
            {!embedded && (
                <div className=" py-16 text-black">
                    <div className="container mx-auto px-4">
                        <div className="mx-auto max-w-3xl text-center">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-400">
                                Curated Storefront
                            </p>
                            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                                Shop products with fresh visuals and weight options
                            </h1>
                            <p className="mx-auto max-w-2xl text-lg text-red-50/90 md:text-xl">
                                Browse across categories, pick the weight you want, and add the exact product variant to your cart.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="container mx-auto py-12 px-4">
                <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Browse Categories</h2>
                            <div className="w-16 h-0.5 bg-red-600 mt-1 rounded-full"></div>
                        </div>
                        <p className="text-gray-500 text-sm">
                            Showing {visibleProducts.length} of {products.products.length} items
                        </p>
                    </div>

                    <p className="mb-5 text-sm text-gray-500">
                        {searchTerm ? `Search results for "${products.searchTerm}"` : "Showing all products"}
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {availableCategories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                    activeCategory === category
                                        ? "bg-red-600 text-white shadow"
                                        : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600"
                                }`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <ProductShowcase
                    title={embedded ? "Filtered" : "Fresh Market"}
                    accent={embedded ? "Products" : "Showcase"}
                    badge={embedded ? "Live Search" : "New Design"}
                    description=""
                    products={visibleProducts}
                />
            </div>
        </div>
    );
};

export default Shop;
