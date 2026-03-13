import { useEffect, useRef } from "react";
import { animateFadeIn } from "../animations/sectionReveal";

export const useFadeIn = () => {
    const elementsRef = useRef<(HTMLElement | null)[]>([]);

    useEffect(() => {
        const validElements = elementsRef.current.filter((el): el is HTMLElement => el !== null);
        if (validElements.length > 0) {
            animateFadeIn(validElements);
        }
    }, []);

    const addToRef = (el: HTMLElement | null) => {
        if (el && !elementsRef.current.includes(el)) {
            elementsRef.current.push(el);
        }
    };

    return { addToRef };
};
