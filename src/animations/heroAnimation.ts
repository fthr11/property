import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export const animateHeroParallax = (
    containerRef: RefObject<HTMLElement | null>,
    bgRef: RefObject<HTMLElement | null>,
    titleRef: RefObject<HTMLElement | null>
) => {
    if (!containerRef.current || !bgRef.current || !titleRef.current) return;

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
        },
    });

    // Background parallax
    tl.to(bgRef.current, {
        yPercent: 30, // Move down smoothly
        ease: "none",
    }, 0);

    // Title fade out
    tl.to(titleRef.current, {
        y: 50,
        opacity: 0,
        ease: "none",
    }, 0);
};
