import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export const animateFadeIn = (elementRefts: HTMLElement[]) => {
    elementRefts.forEach((el) => {
        gsap.fromTo(
            el,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Starts when element is 85% from top of viewport
                    toggleActions: "play none none reverse",
                },
            }
        );
    });
};

export const animateStaggerReveal = (
    containerRef: RefObject<HTMLElement | null>,
    childrenClass: string
) => {
    if (!containerRef.current) return;
    const children = containerRef.current.querySelectorAll(`.${childrenClass}`);

    gsap.fromTo(
        children,
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            },
        }
    );
};
