import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ProductsPerPage = 20 | 40 | 60 | 80 | "All";

type SortByOption =
    | "Featured"
    | "Price: Low to High"
    | "Price: High to Low"
    | "Release Date"
    | "Avg. Rating";

interface VendorDetailsUiState {
    isShowByOpen: boolean;
    isSortByOpen: boolean;
    productsPerPage: ProductsPerPage;
    sortByValue: SortByOption;
}

const initialState: VendorDetailsUiState = {
    isShowByOpen: false,
    isSortByOpen: false,
    productsPerPage: 20,
    sortByValue: "Featured",
};

const vendorDetailsUiSlice = createSlice({
    name: "vendorDetailsUi",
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
        setProductsPerPage(state, action: PayloadAction<ProductsPerPage>) {
            state.productsPerPage = action.payload;
        },
        setSortByValue(state, action: PayloadAction<SortByOption>) {
            state.sortByValue = action.payload;
            state.isSortByOpen = false;
        },
    },
});

export const { toggleShowBy, closeShowBy, toggleSortBy, closeSortBy, setProductsPerPage, setSortByValue } = vendorDetailsUiSlice.actions;
export default vendorDetailsUiSlice.reducer;