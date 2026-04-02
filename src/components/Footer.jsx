import React from "react";
import {
    FaEnvelope,
    FaFacebook,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative mt-20 overflow-hidden rounded-t-[3rem] border-t border-red-100 bg-[linear-gradient(180deg,#fff7ed_0%,#fff1f2_42%,#fff7ed_100%)] text-slate-700">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(239,68,68,0.12),_transparent_26%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300 to-transparent" />

            {/* Increased max-width from 1440px to 1600px for larger layout */}
            <div className="relative mx-auto max-w-[1600px] px-6 py-20 md:px-10 lg:px-16">
                {/* Increased padding & gap inside the white card */}
                <div className="grid gap-12 rounded-[2.5rem] border border-white/70 bg-white/75 p-10 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1fr]">
                    
                    {/* Brand section - larger text */}
                    <div className="max-w-lg transition duration-300 hover:-translate-y-1">
                        <h1 className="text-base font-semibold uppercase tracking-[0.35em] text-red-500">
                            ShopEase
                        </h1>
                        <p className="mt-5 text-base leading-7 text-slate-600">
                            We are dedicated to bringing you the best deals and quality products,
                            carefully curated to meet your everyday needs. Our mission is to make
                            shopping simple, secure, and enjoyable for everyone.
                        </p>
                    </div>

                    {/* Quick Links - larger text & spacing */}
                    <div>
                        <h4 className="text-base font-semibold uppercase tracking-[0.28em] text-red-500">
                            Quick Links
                        </h4>
                        <ul className="mt-6 space-y-4">
                            <li>
                                <Link to="/" className="inline-flex items-center text-base text-slate-600 transition duration-300 hover:translate-x-1 hover:text-red-500">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/shop" className="inline-flex items-center text-base text-slate-600 transition duration-300 hover:translate-x-1 hover:text-red-500">
                                    Shop
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="inline-flex items-center text-base text-slate-600 transition duration-300 hover:translate-x-1 hover:text-red-500">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="inline-flex items-center text-base text-slate-600 transition duration-300 hover:translate-x-1 hover:text-red-500">
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us - larger text & spacing */}
                    <div>
                        <h4 className="text-base font-semibold uppercase tracking-[0.28em] text-red-500">
                            Contact Us
                        </h4>
                        <ul className="mt-6 space-y-5 text-base text-slate-600">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 text-red-400 text-xl" />
                                <span>123 Commerce Street, New Delhi</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-red-400 text-xl" />
                                <span>+91 9345390269</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-red-400 text-xl" />
                                <span>support@ecommerce.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Follow Us - larger icons and padding */}
                    <div>
                        <h4 className="text-base font-semibold uppercase tracking-[0.28em] text-red-500">
                            Follow Us
                        </h4>
                        <div className="mt-6 flex flex-wrap gap-4">
                            <a href="#" className="rounded-full border border-red-100 bg-white p-3.5 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-500 hover:text-white hover:shadow-[0_18px_30px_-20px_rgba(239,68,68,0.7)]">
                                <FaFacebook size={22} />
                            </a>
                            <a href="#" className="rounded-full border border-red-100 bg-white p-3.5 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-500 hover:text-white hover:shadow-[0_18px_30px_-20px_rgba(239,68,68,0.7)]">
                                <FaTwitter size={22} />
                            </a>
                            <a href="#" className="rounded-full border border-red-100 bg-white p-3.5 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-500 hover:text-white hover:shadow-[0_18px_30px_-20px_rgba(239,68,68,0.7)]">
                                <FaGithub size={22} />
                            </a>
                            <a href="#" className="rounded-full border border-red-100 bg-white p-3.5 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-500 hover:text-white hover:shadow-[0_18px_30px_-20px_rgba(239,68,68,0.7)]">
                                <FaLinkedin size={22} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar - larger text and spacing */}
            <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-6 py-8 text-base text-slate-500 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
                <p>&copy; {currentYear} ShopEase. All rights reserved.</p>
                <p>Shopping made simple, secure, and enjoyable.</p>
            </div>
        </footer>
    );
};

export default Footer;