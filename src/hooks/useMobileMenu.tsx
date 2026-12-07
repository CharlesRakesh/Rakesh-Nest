import { useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { openMobileMenu as openAction, closeMobileMenu as closeAction } from "../store/slices/navigationSlice";

/**
 * Mobile sidebar menu — replaces mobileHeaderActive() from main.js.
 * Open/closed flag now lives in the Redux `navigation` slice so the burger
 * button, HeaderMobile drawer, and overlay all read the same source of truth
 * without prop drilling.
 *
 * Usage:
 *   const { isMobileMenuOpen, openMobileMenu, closeMobileMenu } = useMobileMenu();
 *
 *   Pass isMobileMenuOpen as a prop/context to HeaderMobile and the burger button.
 */
const useMobileMenu = () => {
    const isMobileMenuOpen = useAppSelector((state) => state.navigation.isMobileMenuOpen);
    const dispatch = useAppDispatch();

    const openMobileMenu = useCallback(() => {
        dispatch(openAction());
        document.body.classList.add("mobile-menu-active");
    }, [dispatch]);

    const closeMobileMenu = useCallback(() => {
        dispatch(closeAction());
        document.body.classList.remove("mobile-menu-active");
    }, [dispatch]);

    // Close menu on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeMobileMenu();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [closeMobileMenu]);

    // Cleanup body class on unmount
    useEffect(() => {
        return () => document.body.classList.remove("mobile-menu-active");
    }, []);

    return { isMobileMenuOpen, openMobileMenu, closeMobileMenu };
};

export default useMobileMenu;
