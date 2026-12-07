import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ShippingState {
    shippingDropdownOpen: boolean;
    shippingDropdownSelected: string;
}

const initialState: ShippingState = {
    shippingDropdownOpen: false,
    shippingDropdownSelected: 'Select State',
};

const shippingSlice = createSlice({
    name: 'shipping',
    initialState,
    reducers: {
        setShippingDropdownOpen(state, action: PayloadAction<boolean>) {
            state.shippingDropdownOpen = action.payload;
        },
        selectShippingDropdownValue(state, action: PayloadAction<string>) {
            state.shippingDropdownSelected = action.payload;
            state.shippingDropdownOpen = false;
        },
    },
});

export const { setShippingDropdownOpen, selectShippingDropdownValue } = shippingSlice.actions;
export default shippingSlice.reducer;
