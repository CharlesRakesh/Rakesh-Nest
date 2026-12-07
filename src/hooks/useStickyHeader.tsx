import { useEffect } from "react";

/**
 * Sticky header — replaces the jQuery "Menu Stick" block in main.js
 * Adds/removes the "stick" class on .sticky-bar when scrollY >= threshold (200px).
 */
const useStickyHeader = (threshold = 200) => {
    useEffect(() => {
        const handleScroll = () => {
            const header = document.querySelector<HTMLElement>(".sticky-bar");
            if (!header) return;

            if (window.scrollY < threshold) {
                header.classList.remove("stick");
                document.querySelector(".header-style-2 .categories-dropdown-active-large")?.classList.remove("open");
                document.querySelector(".header-style-2 .categories-button-active")?.classList.remove("open");
            } else {
                header.classList.add("stick");
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // run once on mount

        return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);
};

export default useStickyHeader;
