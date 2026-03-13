import Link from "next/link";
import { MoveUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#111111] text-white pt-24 pb-12">
            <div className="container mx-auto px-6 max-w-8xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20 border-b border-white/10 pb-20">

                    <div className="lg:col-span-2 flex flex-col justify-between">
                        <div>
                            <Link href="/" className="text-3xl font-semibold tracking-tight inline-block mb-6">
                                Arkhana
                            </Link>
                            <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-8">
                                Premium property development, crafted with intent and built to last.
                                Creating spaces that elevate everyday living into extraordinary experiences.
                            </p>
                        </div>

                        <Link
                            href="mailto:hello@arkhana.com"
                            className="inline-flex items-center space-x-2 text-xl md:text-2xl font-light hover:text-[#fca311] transition-colors w-max"
                        >
                            <span>hello@arkhana.com</span>
                            <MoveUpRight size={24} />
                        </Link>
                    </div>

                    <div className="flex flex-col space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-50">
                            Company
                        </h4>
                        <Link href="#about" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            About
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Careers
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Press
                        </Link>
                    </div>

                    <div className="flex flex-col space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-50">
                            Services
                        </h4>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Property Development
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Consultation
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Investment
                        </Link>
                    </div>

                    <div className="flex flex-col space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-50">
                            Properties
                        </h4>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Apartments
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Houses
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Luxury Villas
                        </Link>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium tracking-wide">
                    <p>Copyright © 2025 Arkhana Realty.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
