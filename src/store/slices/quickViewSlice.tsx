import { createSlice } from "@reduxjs/toolkit";

interface QuickViewState {
    quantity: number;
}

const initialState: QuickViewState = {
    quantity: 1,
};

const quickViewSlice = createSlice({
    name: "quickView",
    initialState,
    reducers: {
        increaseQuantity(state) {
            state.quantity += 1;
        },
        decreaseQuantity(state) {
            state.quantity = state.quantity > 1 ? state.quantity - 1 : 1;
        },
        resetQuantity(state) {
            state.quantity = 1;
        },
    },
});

export const { increaseQuantity, decreaseQuantity, resetQuantity } = quickViewSlice.actions;
export default quickViewSlice.reducer;
