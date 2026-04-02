import Offer from "../assets/images/hero2.avif";
import { useSelector } from "react-redux";
import InfoSection from "../components/infosection";
import ProductShowcase from "../components/ProductShowcase";
import Shop from "./Shop";

const Home = () => {
    const products = useSelector((state) => state.product);

    return (
        <div className=" bg-[linear-gradient(180deg,#f9fafb_0%,#fff7ed_36%,#ffffff_100%)]">
            <div>
                <div className="group relative min-h-[420px] overflow-hidden  border border-white/40 shadow-[0_35px_80px_-40px_rgba(15,23,42,0.55)] transition-transform duration-500 hover:-translate-y-1 md:min-h-[500px] lg:min-h-[620px]">
                    <img
                        src={Offer}
                        alt="Special Offer"
                        className="absolute inset-0 h-full w-full object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.28),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(239,68,68,0.22),_transparent_30%)] opacity-80 transition duration-500 group-hover:opacity-100" />
                    <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                    <div className="absolute right-6 top-6 z-20 hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/90 shadow-lg backdrop-blur-md md:block">
                        Fresh Drops
                    </div>
                    <div className="absolute left-6 top-1/2 z-20 max-w-xl -translate-y-1/2 md:left-12">
                        <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-red-400 md:text-base">
                            <span className="inline-block h-0.5 w-8 bg-red-500 transition-all duration-300 group-hover:w-12"></span>
                            Limited Time Offer
                        </p>
                        <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                            Welcome to <span className="text-red-500">ShopEase</span>
                        </h1>
                        <p className="mb-7 max-w-lg text-lg text-white/90 md:text-xl">
                            Millions+ products at your fingertips with smarter picks, smoother browsing, and a storefront that feels made for everyday shopping.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <button className="group/button flex items-center gap-2 rounded-full bg-red-600 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-red-700 hover:shadow-[0_18px_36px_-18px_rgba(220,38,38,0.8)]">
                                Shop Now
                                <svg className="h-5 w-5 transition-transform duration-300 group-hover/button:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>

                            <div className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur-md transition duration-300 group-hover:bg-white/15">
                                New seasonal essentials
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-2 py-4 md:px-4 lg:px-8">
                <div className="">
                    <div className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <InfoSection />
                    </div>
                </div>

                <div className="mt-16">
                    <ProductShowcase
                        title="Top"
                        accent="Products"
                        badge="Home Picks"
                        products={products.products ? products.products.slice(0, 8) : []}
                    />
                </div>

                <div className="mt-16 mb-8">
                    <div className="rounded-2xl bg-gradient-to-r from-gray-50 to-white p-1 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <Shop embedded />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
