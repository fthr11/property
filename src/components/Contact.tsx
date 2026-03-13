"use client";

import { useEffect, useRef } from "react";
import { animateStaggerReveal } from "../animations/sectionReveal";
import { ArrowRight } from "lucide-react";

const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
);

export default function Contact() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        animateStaggerReveal(containerRef, "contact-item");
    }, []);

    const handleWhatsApp = () => {
        const phoneNumber = "YOUR_WHATSAPP_NUMBER"; // You can inject or change this later
        const message = "Hello, I am interested in your property services.";
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-white" ref={containerRef}>
            <div className="container mx-auto px-6 max-w-8xl">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left: Info & CTA */}
                    <div className="flex flex-col justify-center">
                        <div className="contact-item opacity-0 mb-8">
                            <p className="text-sm uppercase tracking-widest text-gray-400 font-semibold mb-6">
                                Get In Touch
                            </p>
                            <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-gray-900 mb-6">
                                Ready to start your next project with us?
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed font-light">
                                Whether you're looking for an architectural consultation, construction management, or interior design, our team is ready to help you bring your vision to life. Let's discuss your requirements today.
                            </p>
                        </div>

                        <div className="contact-item opacity-0 flex flex-col sm:flex-row gap-4 mt-8">
                            <button
                                onClick={handleWhatsApp}
                                className="group flex items-center justify-center space-x-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full transition-all duration-300 font-medium tracking-wide shadow-md shadow-[#25D366]/20"
                            >
                                <WhatsAppIcon />
                                <span>Chat on WhatsApp</span>
                                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        <div className="contact-item opacity-0 mt-16 grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">Office</h4>
                                <p className="text-gray-500 font-light text-sm">123 Property Avenue,<br />Suite 100, New York, NY</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">Contact</h4>
                                <p className="text-gray-500 font-light text-sm">hello@arkhana.com<br />+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="contact-item opacity-0 bg-[#F9F9F9] p-8 md:p-12 rounded-[2rem] border border-gray-100/50 shadow-sm relative overflow-hidden">
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-gradient-to-br from-gray-200 to-transparent opacity-20 filter blur-3xl pointer-events-none"></div>

                        <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-8">Send us a message</h3>
                        <form className="space-y-6 relative" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-xs uppercase tracking-widest font-semibold text-gray-500">First Name</label>
                                    <input type="text" id="firstName" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-sm" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-xs uppercase tracking-widest font-semibold text-gray-500">Last Name</label>
                                    <input type="text" id="lastName" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-sm" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs uppercase tracking-widest font-semibold text-gray-500">Email Address</label>
                                <input type="email" id="email" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-sm" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-xs uppercase tracking-widest font-semibold text-gray-500">Message</label>
                                <textarea id="message" rows={4} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-sm resize-none" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button className="w-full bg-black text-white hover:bg-gray-800 px-8 py-4 rounded-xl transition-all duration-300 font-medium flex items-center justify-center group mt-4">
                                <span>Send Message</span>
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
