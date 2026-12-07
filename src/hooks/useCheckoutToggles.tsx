import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
    toggleLoginInfo as toggleLoginInfoAction,
    toggleLoginInfo3 as toggleLoginInfo3Action,
    toggleSection as toggleSectionAction,
    toggleSection2 as toggleSection2Action,
} from "../store/slices/checkoutSlice";

/**
 * Checkout accordion toggles — replaces the three checkout slideToggle blocks in main.js:
 *   .checkout-click1  → .checkout-login-info
 *   .checkout-click3  → .checkout-login-info3
 *   .checkout-toggle  → .open-toggle
 *   .checkout-toggle2 → .open-toggle2
 *
 * Backed by the Redux `checkout` slice.
 *
 * Usage:
 *   const { showLoginInfo, showLoginInfo3, showToggle, showToggle2,
 *           toggleLoginInfo, toggleLoginInfo3, toggleSection, toggleSection2 } = useCheckoutToggles();
 *
 *   <a onClick={toggleLoginInfo}>Have a coupon?</a>
 *   {showLoginInfo && <div className="checkout-login-info">...</div>}
 */
const useCheckoutToggles = () => {
    const { showLoginInfo, showLoginInfo3, showToggle, showToggle2 } = useAppSelector(
        (state) => state.checkout
    );
    const dispatch = useAppDispatch();

    const toggleLoginInfo = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(toggleLoginInfoAction());
    }, [dispatch]);

    const toggleLoginInfo3 = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(toggleLoginInfo3Action());
    }, [dispatch]);

    const toggleSection = useCallback(() => dispatch(toggleSectionAction()), [dispatch]);
    const toggleSection2 = useCallback(() => dispatch(toggleSection2Action()), [dispatch]);

    return {
        showLoginInfo,
        showLoginInfo3,
        showToggle,
        showToggle2,
        toggleLoginInfo,
        toggleLoginInfo3,
        toggleSection,
        toggleSection2,
    };
};

export default useCheckoutToggles;
