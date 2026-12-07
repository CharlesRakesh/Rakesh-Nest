import { useCallback, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleSortBy as toggleAction, closeSortBy as closeAction } from "../store/slices/shopUiSlice";

/**
 * Sort-by dropdown — replaces the "Sort by active" block in main.js.
 * Backed by the Redux `shopUi` slice; `sortRef` stays local since it's a DOM ref.
 *
 * Usage:
 *   const { isOpen, toggleSortBy, sortRef } = useSortBy();
 *
 *   <div ref={sortRef} className={`sort-by-product-area${isOpen ? " show" : ""}`}>
 *     <div className="sort-by-product-wrap" onClick={toggleSortBy}>Sort by</div>
 *     <div className={`sort-by-dropdown${isOpen ? " show" : ""}`}>...</div>
 *   </div>
 */
const useSortBy = () => {
    const isOpen = useAppSelector((state) => state.shopUi.isSortByOpen);
    const dispatch = useAppDispatch();
    const sortRef = useRef<HTMLDivElement>(null);

    const toggleSortBy = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(toggleAction());
    }, [dispatch]);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
                dispatch(closeAction());
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dispatch]);

    return { isOpen, toggleSortBy, sortRef };
};

export default useSortBy;
