import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { openSearch as openAction, closeSearch as closeAction } from "../store/slices/navigationSlice";

/**
 * Sidebar search panel — replaces sidebarSearch() from main.js.
 * Backed by the Redux `navigation` slice.
 *
 * Usage:
 *   const { isSearchOpen, openSearch, closeSearch } = useSidebarSearch();
 *
 *   <button onClick={openSearch} className="search-active">Search</button>
 *   <div className={`main-search-active${isSearchOpen ? " search-visible" : ""}`}>
 *     <button onClick={closeSearch} className="search-close">×</button>
 *   </div>
 */
const useSidebarSearch = () => {
    const isSearchOpen = useAppSelector((state) => state.navigation.isSearchOpen);
    const dispatch = useAppDispatch();

    const openSearch = useCallback((e?: React.MouseEvent) => {
        e?.preventDefault();
        dispatch(openAction());
    }, [dispatch]);

    const closeSearch = useCallback(() => {
        dispatch(closeAction());
    }, [dispatch]);

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeSearch();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [closeSearch]);

    return { isSearchOpen, openSearch, closeSearch };
};

export default useSidebarSearch;
