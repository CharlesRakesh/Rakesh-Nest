import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleMobileAccordionItem, closeMobileAccordion } from "../store/slices/navigationSlice";

/**
 * Mobile menu accordion — replaces the off-canvas sub-menu jQuery toggle in main.js.
 * Tracks which menu item id is currently open. Backed by the Redux `navigation` slice.
 *
 * Usage:
 *   const { openItem, toggleItem } = useMobileMenuAccordion();
 *
 *   <li className={openItem === "shop" ? "active" : ""}>
 *     <a href="#" onClick={(e) => { e.preventDefault(); toggleItem("shop"); }}>Shop</a>
 *     {openItem === "shop" && <ul>...</ul>}
 *   </li>
 */
const useMobileMenuAccordion = () => {
    const openItem = useAppSelector((state) => state.navigation.mobileAccordionOpenItem);
    const dispatch = useAppDispatch();

    const toggleItem = useCallback((id: string) => {
        dispatch(toggleMobileAccordionItem(id));
    }, [dispatch]);

    const closeAll = useCallback(() => dispatch(closeMobileAccordion()), [dispatch]);

    return { openItem, toggleItem, closeAll };
};

export default useMobileMenuAccordion;
