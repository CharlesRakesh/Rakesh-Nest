import { useEffect, useState } from "react";

/**
 * Scroll-to-top button — replaces $.scrollUp() from main.js.
 *
 * Returns { isVisible } so you can conditionally render the button.
 * Renders its own button into a portal-free div; import and drop
 * <ScrollUpButton /> anywhere in your layout (e.g. MainLayout).
 */

export const useScrollUp = (showAfter = 300) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsVisible(window.scrollY > showAfter);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [showAfter]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return { isVisible, scrollToTop };
};

/** Drop-in <ScrollUpButton /> component — place once in your layout */
export const ScrollUpButton = () => {
    const { isVisible, scrollToTop } = useScrollUp();

    if (!isVisible) return null;

    return (
        <button
            id="scrollUp"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            style={{
                position: "fixed",
                padding: 0,
                margin: 0,
            }}
        >
            <i className="fi-rs-arrow-small-up"></i>
        </button>
    );
};
