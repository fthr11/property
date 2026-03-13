"use client";

import { useEffect, useRef } from "react";
import PropertyCard from "./PropertyCard";
import { animateStaggerReveal } from "../animations/sectionReveal";

const PROPERTIES = [
    {
        id: 1,
        image: "/images/apartment.png",
        category: "Apartment" as const,
        status: "Rent" as const,
        location: "Jakarta Selatan",
        name: "South Sunlight Apartment",
        beds: 4,
        baths: 2,
        size: 1600,
        agentName: "Rachel Gray",
        agentAvatar: "/images/rachel.png",
        price: "Rp. 1.200.000.000",
    },
    {
        id: 2,
        image: "/images/house.png",
        category: "House" as const,
        status: "Sale" as const,
        location: "Depok",
        name: "Marble House",
        beds: 4,
        baths: 3,
        size: 2500,
        agentName: "Steve Parker",
        agentAvatar: "/images/steve.png",
        price: "Rp. 1.550.000.000",
    },
    {
        id: 3,
        image: "/images/mansion.webp",
        category: "Villa" as const,
        status: "Sale" as const,
        location: "Depok",
        name: "Family Mansion",
        beds: 5,
        baths: 3,
        size: 3200,
        agentName: "Rachel Gray",
        agentAvatar: "/images/rachel.png",
        price: "Rp 850.000.000",
    },
    {
        id: 4,
        image: "/images/modern.jpeg",
        category: "Minimalist House" as const,
        status: "Rent" as const,
        location: "Jakarta Pusat",
        name: "Westside View Loft",
        beds: 2,
        baths: 1,
        size: 950,
        agentName: "Steve Parker",
        agentAvatar: "/images/steve.png",
        price: "Rp 1.000.000.000",
    },
    {
        id: 5,
        image: "/images/modern jakarta.jpg",
        category: "House" as const,
        status: "Sale" as const,
        location: "Jakarta Selatan",
        name: "Greenwood Estate",
        beds: 3,
        baths: 2,
        size: 1800,
        agentName: "Rachel Gray",
        agentAvatar: "/images/rachel.png",
        price: "Rp 900.000.000",
    },
    {
        id: 6,
        image: "/images/modern jakarta 2.jpg",
        category: "Modern House" as const,
        status: "Sale" as const,
        location: "Depok",
        name: "Luxury Skyline Villa",
        beds: 6,
        baths: 4,
        size: 4500,
        agentName: "Steve Parker",
        agentAvatar: "/images/steve.png",
        price: "Rp. 1.850.000.000",
    },
];

export default function PropertyGrid() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        animateStaggerReveal(containerRef, "property-card-parent");
    }, []);

    return (
        <section id="properties" className="py-24 md:py-32 bg-white" ref={containerRef}>
            <div className="container mx-auto px-6 max-w-8xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 property-card-parent opacity-0">
                    <div>
                        <p className="text-sm uppercase tracking-widest text-[#fca311] font-semibold mb-4">
                            Featured Listing
                        </p>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-gray-900 leading-[1.1]">
                            Discover our premium
                            <br />
                            property collections
                        </h2>
                    </div>
                    <button className="mt-8 md:mt-0 font-medium text-black border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
                        View all properties
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROPERTIES.map((property) => (
                        <div key={property.id} className="property-card-parent opacity-0">
                            <PropertyCard {...property} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
