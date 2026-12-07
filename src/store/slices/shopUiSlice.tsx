import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ProductsPerPage = 20 | 40 | 60 | 80 | "All";

type SortByOption =
    | "Featured"
    | "Price: Low to High"
    | "Price: High to Low"
    | "Release Date"
    | "Avg. Rating";

interface ShopUiState {
    isSortByOpen: boolean;
    isShowByOpen: boolean;
    isFilterOpen: boolean;
    isFilterIconActive: boolean;
    productsPerPage: ProductsPerPage;
    sortByValue: SortByOption;
}

const initialState: ShopUiState = {
    isSortByOpen: false,
    isShowByOpen: false,
    isFilterOpen: false,
    isFilterIconActive: false,
    productsPerPage: 20,
    sortByValue: "Featured",
};

const shopUiSlice = createSlice({
    name: "shopUi",
    initialState,
    reducers: {
        toggleSortBy(state) {
            state.isSortByOpen = !state.isSortByOpen;
        },
        closeSortBy(state) {
            state.isSortByOpen = false;
        },
        toggleShowBy(state) {
            state.isShowByOpen = !state.isShowByOpen;
        },
        closeShowBy(state) {
            state.isShowByOpen = false;
        },
        toggleShopFilter(state) {
            state.isFilterOpen = !state.isFilterOpen;
            state.isFilterIconActive = !state.isFilterIconActive;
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

export const { toggleSortBy, closeSortBy, toggleShowBy, closeShowBy, toggleShopFilter, setProductsPerPage, setSortByValue } = shopUiSlice.actions;
export default shopUiSlice.reducer;