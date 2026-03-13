import { useEffect, useRef } from "react";
import { animateHeroParallax } from "../animations/heroAnimation";

export const useParallaxHero = () => {
    const containerRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        animateHeroParallax(containerRef, bgRef, titleRef);
    }, []);

    return { containerRef, bgRef, titleRef };
};
