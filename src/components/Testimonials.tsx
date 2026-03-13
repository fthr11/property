"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animateStaggerReveal } from "../animations/sectionReveal";

const TESTIMONIALS = [
    {
        id: 1,
        quote: "Arkhana delivered our new office space on time and beyond expectations. Their attention to detail made the entire process seamless.",
        name: "Sarah Jenkins",
        role: "CEO",
        company: "TechNova",
        avatar: "/images/rachel.png",
    },
    {
        id: 2,
        highlight: true,
        title: "99%",
        subtitle: "Defect-free handover rate achieved for Stonebridge Estates",
        companyLogo: "Stonebridge",
    },
    {
        id: 3,
        quote: "From planning through to completion, Arkhana were a reliable and proactive partner on a complex multi-phase project.",
        name: "Michael Chen",
        role: "Head of Property",
        company: "Lakeside Corp",
        avatar: "/images/steve.png",
    },
    {
        id: 4,
        quote: "High-quality materials, built without compromise and exactly as Formed expect. One of the best contractors we worked with.",
        name: "Emma Williams",
        role: "Lead Architect",
        company: "Formed Ltd",
        avatar: "/images/rachel.png",
    },
];

export default function Testimonials() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        animateStaggerReveal(containerRef, "testimonial-card-item");
    }, []);

    return (
        <section id="testimonials" className="py-24 md:py-32 bg-[#F9F9F9]" ref={containerRef}>
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="max-w-3xl mx-auto text-center mb-16 testimonial-card-item opacity-0">
                    <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-6">
                        Client Feedback
                    </p>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.2] text-gray-900">
                        We support our clients at every stage, delivering projects that meet goals, timelines, and expectations.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TESTIMONIALS.map((t) => (
                        <div
                            key={t.id}
                            className={`testimonial-card-item opacity-0 rounded-2xl p-8 flex flex-col justify-between ${t.highlight
                                ? "bg-[#fca311] text-black"
                                : "bg-white border border-gray-100 shadow-sm"
                                }`}
                        >
                            {t.highlight ? (
                                <div className="h-full flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-6xl md:text-7xl font-light tracking-tighter mb-4">
                                            {t.title}
                                        </h3>
                                        <p className="text-lg font-medium leading-relaxed opacity-90">
                                            {t.subtitle}
                                        </p>
                                    </div>
                                    <div className="mt-8 font-semibold uppercase tracking-wider text-sm opacity-80">
                                        {t.companyLogo}
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col justify-between group">
                                    <div className="mb-8">
                                        <span className="text-4xl text-gray-300 leading-none block mb-4">&quot;</span>
                                        <p className="text-gray-700 text-[15px] leading-relaxed font-medium">
                                            {t.quote}
                                        </p>
                                    </div>

                                    <div className="flex items-center space-x-3 mt-auto border-t border-gray-100 pt-6">
                                        <div className="w-10 h-10 relative rounded-full overflow-hidden flex-shrink-0">
                                            <Image src={t.avatar!} alt={t.name!} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                                            <p className="text-xs text-gray-500 font-medium">
                                                {t.role}, {t.company}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
