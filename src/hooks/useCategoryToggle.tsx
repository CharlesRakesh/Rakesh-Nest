import { useCallback, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleCategory as toggleCategoryAction, closeCategory as closeCategoryAction } from "../store/slices/navigationSlice";

/**
 * Category dropdown toggle — replaces the "Category toggle function" block in main.js.
 *
 * Usage:
 *   const { isOpen, toggleCategory, categoryRef } = useCategoryToggle();
 *
 *   <div ref={categoryRef}>
 *     <a className={`categories-button-active${isOpen ? " open" : ""}`}
 *        onClick={toggleCategory}>Browse All Categories</a>
 *     <div className={`categories-dropdown-active-large${isOpen ? " open" : ""}`}>
 *       ...
 *     </div>
 *   </div>
 */
const useCategoryToggle = () => {
    const isOpen = useAppSelector((state) => state.navigation.isCategoryOpen);
    const dispatch = useAppDispatch();
    const categoryRef = useRef<HTMLDivElement>(null);

    const toggleCategory = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(toggleCategoryAction());
    }, [dispatch]);

    const closeCategory = useCallback(() => dispatch(closeCategoryAction()), [dispatch]);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
                dispatch(closeCategoryAction());
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dispatch]);

    return { isOpen, toggleCategory, closeCategory, categoryRef };
};

export default useCategoryToggle;
