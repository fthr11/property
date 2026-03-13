"use client";

import { useEffect, useRef } from "react";
import { useFadeIn } from "../hooks/useFadeIn";
import { animateCounter } from "../animations/counterAnimation";

export default function About() {
    const { addToRef } = useFadeIn();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        animateCounter(containerRef);
    }, []);

    return (
        <section id="about" className="py-24 md:py-32 bg-[#F9F9F9] text-black">
            <div className="container mx-auto px-6 max-w-8xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    {/* Left Column */}
                    <div className="flex flex-col h-full justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-widest text-gray-500 mb-8 font-semibold">
                                Our Story
                            </p>
                            <h2
                                ref={addToRef}
                                className="text-3xl md:text-5xl lg:text-[40px] leading-[1.2] font-medium tracking-tight text-gray-900"
                            >
                                From concept to completion, we deliver small and large scale
                                property developments with a focus on high quality, efficiency,
                                and impact.
                            </h2>
                        </div>

                        <div className="mt-24 text-gray-400 text-sm hidden lg:flex items-end justify-between border-t border-gray-200 pt-6 font-medium">
                            <span>EST. 2005</span>
                            <div className="flex gap-1">
                                <span className="w-2 h-2 rounded-full bg-[#fca311]" />
                                <span className="w-2 h-2 rounded-full bg-[#fca311]" />
                                <span className="w-2 h-2 rounded-full bg-[#fca311]" />
                                <span className="w-2 h-2 rounded-full bg-[#fca311]" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Statistics */}
                    <div
                        ref={containerRef}
                        className="grid grid-cols-1 gap-12 lg:border-l lg:border-gray-200 lg:pl-16"
                    >
                        <div ref={addToRef} className="border-b border-gray-200 pb-12">
                            <h3 className="text-5xl md:text-6xl font-normal text-gray-900 mb-4 tracking-tighter">
                                <span
                                    className="counter"
                                    data-target="15"
                                    data-suffix="+"
                                >
                                    0
                                </span>
                            </h3>
                            <p className="text-gray-500 text-base max-w-sm leading-relaxed">
                                Years of experience delivering complex property developments
                            </p>
                        </div>

                        <div ref={addToRef} className="border-b border-gray-200 pb-12">
                            <h3 className="text-5xl md:text-6xl font-normal text-gray-900 mb-4 tracking-tighter">
                                <span
                                    className="counter"
                                    data-target="132"
                                    data-suffix=""
                                >
                                    0
                                </span>
                            </h3>
                            <p className="text-gray-500 text-base max-w-sm leading-relaxed">
                                Residential and mixed-use projects successfully completed
                            </p>
                        </div>

                        <div ref={addToRef}>
                            <h3 className="text-5xl md:text-6xl font-normal text-gray-900 mb-4 tracking-tighter">
                                <span
                                    className="counter"
                                    data-target="37"
                                    data-suffix="K+"
                                >
                                    0
                                </span>
                            </h3>
                            <p className="text-gray-500 text-base max-w-sm leading-relaxed">
                                Homes built to support growing communities worldwide
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}