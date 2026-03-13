import { RefObject } from "react";
import gsap from "gsap";

export const animateCounter = (containerRef: RefObject<HTMLElement | null>) => {
    if (!containerRef.current) return;
    const counters = containerRef.current.querySelectorAll<HTMLElement>(".counter");

    counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix ?? ""; // e.g. "+", "K+", "%"
        const obj = { value: 0 };

        gsap.to(obj, {
            value: target,
            duration: 2.5,
            ease: "power1.out",
            snap: { value: 1 },
            onUpdate: () => {
                counter.textContent = obj.value + suffix;
            },
        });
    });
};