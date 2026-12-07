import { createSlice } from "@reduxjs/toolkit";

interface ProductDetailsState {
    quantity: number;
}

const initialState: ProductDetailsState = {
    quantity: 1,
};

const productDetailsSlice = createSlice({
    name: "productDetails",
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

export const { increaseQuantity, decreaseQuantity, resetQuantity } = productDetailsSlice.actions;
export default productDetailsSlice.reducer;
