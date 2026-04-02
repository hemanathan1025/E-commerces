import React from "react";
import { FaShippingFast, FaHeadset, FaMoneyBillWave, FaLock, FaTag } from "react-icons/fa";

const InfoSection = () => {
    const infoData = [
        {
            icon: <FaShippingFast className="text-3xl text-red-500" />,
            title: "Free Shipping",
            description: "Enjoy free shipping on all orders over $50. Shop now and save!",
        },
        {
            icon: <FaHeadset className="text-3xl text-red-500" />,
            title: "24/7 Support",
            description: "Our support team is here to assist you 24/7. Contact us anytime!",
        },
        {
            icon: <FaMoneyBillWave className="text-3xl text-red-500" />,
            title: "Money Back Guarantee",
            description: "Not satisfied? We offer a 30-day money-back guarantee on all products.",
        },
        {
            icon: <FaLock className="text-3xl text-red-500" />,
            title: "Secure Payment",
            description: "Shop with confidence. We use secure payment gateways to protect your information.",
        },
        {
            icon: <FaTag className="text-3xl text-red-500" />,
            title: "Best Deals",
            description: "Discover unbeatable deals and discounts on a wide range of products.",
        },
    ];

    return (
        <div className="bg-transparent pb-4 pt-6">
            <div className="container mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                {infoData.map((item, index) => (
                    <div
                        key={index}
                        className="group rounded-[1.75rem] border border-red-100 bg-gradient-to-b from-white to-orange-50/60 p-5 text-center shadow-[0_18px_50px_-30px_rgba(15,23,42,0.45)] transition-all duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-[0_24px_60px_-28px_rgba(220,38,38,0.28)]"
                    >
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm transition duration-300 group-hover:scale-110 group-hover:bg-red-50">
                            {item.icon}
                        </div>
                        <h3 className="mt-4 text-xl font-semibold text-gray-900">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InfoSection;
