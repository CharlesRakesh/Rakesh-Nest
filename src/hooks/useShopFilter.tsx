import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleShopFilter } from "../store/slices/shopUiSlice";

/**
 * Shop filter panel toggle — replaces the shop filter jQuery block in main.js.
 * Backed by the Redux `shopUi` slice.
 *
 * Usage:
 *   const { isFilterOpen, isFilterIconActive, toggleFilter } = useShopFilter();
 *
 *   <button className={`shop-filter-toogle${isFilterIconActive ? " active" : ""}`}
 *           onClick={toggleFilter}>Filter</button>
 *   {isFilterOpen && <div className="shop-product-fillter-header">...</div>}
 */
const useShopFilter = () => {
    const isFilterOpen = useAppSelector((state) => state.shopUi.isFilterOpen);
    const isFilterIconActive = useAppSelector((state) => state.shopUi.isFilterIconActive);
    const dispatch = useAppDispatch();

    const toggleFilter = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(toggleShopFilter());
    }, [dispatch]);

    return { isFilterOpen, isFilterIconActive, toggleFilter };
};

export default useShopFilter;
