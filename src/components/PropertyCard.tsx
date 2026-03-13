import Image from "next/image";
import { MapPin } from "lucide-react";

interface PropertyProps {
    image: string;
    category: "Apartment" | "House" | "Villa" | "Minimalist House" | "Modern House";
    status: "Rent" | "Sale";
    location: string;
    name: string;
    beds: number;
    baths: number;
    size: number;
    agentName: string;
    agentAvatar: string;
    price: string;
}

export default function PropertyCard({
    image,
    category,
    status,
    location,
    name,
    beds,
    baths,
    size,
    agentName,
    agentAvatar,
    price,
}: PropertyProps) {
    return (
        <div className="property-card group bg-white rounded-[20px] overflow-hidden border border-gray-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 relative cursor-pointer flex flex-col h-full">
            {/* Image container */}
            <div className="relative h-64 w-full overflow-hidden p-3 pb-0">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex space-x-2">
                        <span className="bg-black/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                            {category}
                        </span>
                        <span className="bg-white/90 backdrop-blur-md text-black text-xs font-semibold px-3 py-1.5 rounded-full capitalize shadow-sm">
                            {status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-gray-400 text-xs font-medium space-x-1 mb-3 uppercase tracking-wider">
                    <MapPin size={14} className="text-gray-900" />
                    <span>{location}</span>
                </div>

                <h3 className="text-xl font-medium text-gray-900 mb-3 group-hover:text-black transition-colors">
                    {name}
                </h3>

                {/* Specs */}
                <div className="flex items-center text-sm text-gray-500 mb-6 space-x-4">
                    <div className="flex items-center space-x-1.5">
                        <span>Beds {beds}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <div className="flex items-center space-x-1.5">
                        <span>Baths {baths}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <div className="flex items-center space-x-1.5">
                        <span>{size} Sqft</span>
                    </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 relative rounded-full overflow-hidden flex-shrink-0">
                            <Image
                                src={agentAvatar}
                                alt={agentName}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{agentName}</span>
                    </div>

                    <div className="text-right">
                        <p className="text-lg font-semibold text-black tracking-tight">{price}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
