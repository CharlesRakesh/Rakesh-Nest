import { useEffect, useState } from "react";

/**
 * Page preloader — replaces the $(window).on("load") preloader block in main.js.
 *
 * Usage:
 *   const isLoading = usePreloader(450); // 450ms delay matches the original
 *
 *   {isLoading && <div id="preloader-active">...</div>}
 *
 * The body overflow is handled automatically inside the hook.
 */
const usePreloader = (delay = 450): boolean => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const timer = setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = "visible";
        }, delay);

        return () => {
            clearTimeout(timer);
            document.body.style.overflow = "visible";
        };
    }, [delay]);

    return isLoading;
};

export default usePreloader;
