import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleMoreCategories, closeMoreCategories } from "../store/slices/navigationSlice";

/**
 * "Show more categories" toggle — replaces the more_categories jQuery block in main.js.
 * Backed by the Redux `navigation` slice.
 *
 * Usage:
 *   const { isMoreOpen, toggleMore, closeMore } = useMoreCategories();
 *
 *   <div className={`more_categories${isMoreOpen ? " show" : ""}`} onClick={toggleMore}>
 *     <span className="heading-sm-1">{isMoreOpen ? "Show less..." : "Show more..."}</span>
 *   </div>
 *   {isMoreOpen && <div className="more_slide_open">...</div>}
 */
const useMoreCategories = () => {
    const isMoreOpen = useAppSelector((state) => state.navigation.isMoreCategoriesOpen);
    const dispatch = useAppDispatch();

    const toggleMore = useCallback(() => {
        dispatch(toggleMoreCategories());
    }, [dispatch]);

    const closeMore = useCallback(() => {
        dispatch(closeMoreCategories());
    }, [dispatch]);

    return { isMoreOpen, toggleMore, closeMore };
};

export default useMoreCategories;
