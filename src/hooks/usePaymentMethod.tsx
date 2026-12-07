import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectPayment as selectPaymentAction } from "../store/slices/checkoutSlice";

/**
 * Payment method selector — replaces paymentMethodChanged() from main.js.
 * Backed by the Redux `checkout` slice.
 *
 * Usage:
 *   const { selectedPayment, selectPayment } = usePaymentMethod();
 *
 *   <div className={`sin-payment${selectedPayment === "cod" ? " payment-selected" : ""}`}>
 *     <input type="radio" name="payment_method" value="cod"
 *            onChange={() => selectPayment("cod")} />
 *     Cash on Delivery
 *   </div>
 */
const usePaymentMethod = (defaultMethod = "") => {
    const selectedPayment = useAppSelector((state) => state.checkout.selectedPayment);
    const dispatch = useAppDispatch();

    // Seed the default method once, without clobbering a value the user already picked.
    useEffect(() => {
        if (defaultMethod && !selectedPayment) {
            dispatch(selectPaymentAction(defaultMethod));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const selectPayment = useCallback((method: string) => {
        dispatch(selectPaymentAction(method));
    }, [dispatch]);

    return { selectedPayment, selectPayment };
};

export default usePaymentMethod;
