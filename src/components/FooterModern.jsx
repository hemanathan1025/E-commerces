import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const FooterModern = () => {
    const currentYear = new Date().getFullYear();
    const footerLinks = [
        { label: "Home", to: "/" },
        { label: "Store", to: "/shop" },
        { label: "Wishlist", to: "/wishlist" },
        { label: "Cart", to: "/cart" },
    ];

    return (
        <footer className="mt-16 bg-slate-950 text-slate-300">
            <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:px-12">
                <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr]">
                    <div className="max-w-md">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500">
                            ShopEase
                        </p>
                        <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                            Premium products curated for modern everyday life.
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-slate-400">
                            Inspired by a more editorial storefront, this experience brings together
                            cleaner layouts, thoughtful details, and easy product discovery.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Menu</h4>
                        <ul className="mt-5 space-y-3">
                            {footerLinks.map((item) => (
                                <li key={item.label}>
                                    <Link to={item.to} className="text-sm text-slate-300 transition hover:text-white">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Contact</h4>
                        <ul className="mt-5 space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 text-slate-500" />
                                <span>123 Commerce Street, New Delhi</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-slate-500" />
                                <span>+91 9345390269</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-slate-500" />
                                <span>support@shopease.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Follow</h4>
                        <div className="mt-5 flex gap-3">
                            <a href="#" className="rounded-full border border-white/10 p-3 transition hover:border-white/30 hover:bg-white hover:text-slate-950">
                                <FaTwitter size={16} />
                            </a>
                            <a href="#" className="rounded-full border border-white/10 p-3 transition hover:border-white/30 hover:bg-white hover:text-slate-950">
                                <FaGithub size={16} />
                            </a>
                            <a href="#" className="rounded-full border border-white/10 p-3 transition hover:border-white/30 hover:bg-white hover:text-slate-950">
                                <FaLinkedin size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-6 text-sm text-slate-500 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                <p>&copy; {currentYear} ShopEase. All rights reserved.</p>
                <p>Designed for a cleaner, editorial shopping experience.</p>
            </div>
        </footer>
    );
};

export default FooterModern;
