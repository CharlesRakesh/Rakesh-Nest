import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type VendorsPerPage = 20 | 40 | 60 | 80 | "All";

type VendorsSortByOption =
    | "Featured"
    | "Mall"
    | "Preferred"
    | "Total items"
    | "Avg. Rating";

interface VendorsUiState {
    isShowByOpen: boolean;
    isSortByOpen: boolean;
    vendorsPerPage: VendorsPerPage;
    sortByValue: VendorsSortByOption;
}

const initialState: VendorsUiState = {
    isShowByOpen: false,
    isSortByOpen: false,
    vendorsPerPage: 20,
    sortByValue: "Featured",
};

const vendorsUiSlice = createSlice({
    name: "vendorsUi",
    initialState,
    reducers: {
        toggleShowBy(state) {
            state.isShowByOpen = !state.isShowByOpen;
        },
        closeShowBy(state) {
            state.isShowByOpen = false;
        },
        toggleSortBy(state) {
            state.isSortByOpen = !state.isSortByOpen;
        },
        closeSortBy(state) {
            state.isSortByOpen = false;
        },
        setVendorsPerPage(state, action: PayloadAction<VendorsPerPage>) {
            state.vendorsPerPage = action.payload;
        },
        setSortByValue(state, action: PayloadAction<VendorsSortByOption>) {
            state.sortByValue = action.payload;
            state.isSortByOpen = false;
        },
    },
});

export const { toggleShowBy, closeShowBy, toggleSortBy, closeSortBy, setVendorsPerPage, setSortByValue } = vendorsUiSlice.actions;
export default vendorsUiSlice.reducer;