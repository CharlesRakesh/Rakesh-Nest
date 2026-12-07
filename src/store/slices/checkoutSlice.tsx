import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CheckoutState {
    showLoginInfo: boolean;
    showLoginInfo3: boolean;
    showToggle: boolean;
    showToggle2: boolean;
    selectedPayment: string;
}

const initialState: CheckoutState = {
    showLoginInfo: false,
    showLoginInfo3: false,
    showToggle: false,
    showToggle2: false,
    selectedPayment: "",
};

const checkoutSlice = createSlice({
    name: "checkout",
    initialState,
    reducers: {
        toggleLoginInfo(state) {
            state.showLoginInfo = !state.showLoginInfo;
        },
        toggleLoginInfo3(state) {
            state.showLoginInfo3 = !state.showLoginInfo3;
        },
        toggleSection(state) {
            state.showToggle = !state.showToggle;
        },
        toggleSection2(state) {
            state.showToggle2 = !state.showToggle2;
        },
        selectPayment(state, action: PayloadAction<string>) {
            state.selectedPayment = action.payload;
        },
    },
});

export const {
    toggleLoginInfo,
    toggleLoginInfo3,
    toggleSection,
    toggleSection2,
    selectPayment,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
