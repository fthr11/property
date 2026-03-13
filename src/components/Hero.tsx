"use client";

import Image from "next/image";
import { useParallaxHero } from "../hooks/useParallaxHero";
import { useFadeIn } from "../hooks/useFadeIn";

export default function Hero() {
    const { containerRef, bgRef, titleRef } = useParallaxHero();
    const { addToRef } = useFadeIn();

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        >
            <div
                ref={bgRef}
                className="absolute inset-0 w-full h-[130%] -top-[15%] left-0 pointer-events-none"
            >
                <img
                    src="https://www.nichiha.com/uploads/7-Modern-Homes-Using-Wall-Paneling-Right/Nichiha-ArchitecturalBlock-Modern.jpg?t=1629137943"
                    alt="Modern luxurious house"
                    className="object-cover"

                />
                {/* Dark overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
            </div>

            <div
                ref={titleRef}
                className="relative z-10 text-center text-white px-6 w-full max-w-4xl mx-auto flex flex-col items-center justify-center"
            >
                <h1
                    ref={addToRef}
                    className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-6"
                >
                    Your dream home,
                    <br />
                    just a step away
                </h1>

                <p
                    ref={addToRef}
                    className="text-lg md:text-xl font-light text-white/90 max-w-2xl mx-auto leading-relaxed"
                >
                    Discover exceptional properties with modern aesthetics. From conceptual
                    design to the final key exchange, your perfect sanctuary awaits.
                </p>

                <button
                    ref={addToRef}
                    className="cursor-pointer mt-12 px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-black transition-colors font-medium rounded-full "
                >
                    Explore Properties
                </button>
            </div>
        </section>
    );
}
