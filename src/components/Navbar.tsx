"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled
                ? "bg-white/90 backdrop-blur-md shadow-sm py-4 text-black"
                : "bg-transparent py-6 text-white"
                }`}
        >
            <div className="container mx-auto px-6 max-w-x8l flex items-center justify-between">
                <Link href="/" className="text-2xl font-semibold tracking-tight">
                    Arkhana
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center space-x-10 text-sm font-medium">
                    <Link href="#home" className="hover:opacity-75 transition-opacity">
                        Home
                    </Link>
                    <Link href="#about" className="hover:opacity-75 transition-opacity">
                        About
                    </Link>
                    <Link href="#properties" className="hover:opacity-75 transition-opacity">
                        Properties
                    </Link>
                    <Link href="#testimonials" className="hover:opacity-75 transition-opacity">
                        Testimonials
                    </Link>
                </nav>

                <div className="hidden md:block">
                    <Link
                        href="#contact"
                        className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${isScrolled
                            ? "bg-black text-white hover:bg-black/90"
                            : "bg-white text-black hover:bg-white/90"
                            }`}
                    >
                        Contact Us
                    </Link>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white text-black shadow-lg py-6 px-6 flex flex-col space-y-4">
                    <Link
                        href="#home"
                        className="text-lg font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        href="#about"
                        className="text-lg font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        About
                    </Link>
                    <Link
                        href="#properties"
                        className="text-lg font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Properties
                    </Link>
                    <Link
                        href="#testimonials"
                        className="text-lg font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Testimonials
                    </Link>
                    <div className="pt-4 mt-2 border-t border-gray-100">
                        <Link
                            href="#contact"
                            className="inline-block px-6 py-3 bg-black text-white rounded-full text-center"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
