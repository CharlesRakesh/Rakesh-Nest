import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * One slice covers pagination for every listing page (Vendors, VendorDetails
 * products tab, Blogs, Shop grid) since they all follow the exact same
 * "currentPage" pattern. Each page keeps its own counter under its own key
 * so paging on one page never affects another.
 */
type PaginationKey = "vendors" | "vendorDetails" | "blogs" | "productShow";

type PaginationState = Record<PaginationKey, number>;

const initialState: PaginationState = {
    vendors: 1,
    vendorDetails: 1,
    blogs: 1,
    productShow: 1,
};

const paginationSlice = createSlice({
    name: "pagination",
    initialState,
    reducers: {
        setPage(state, action: PayloadAction<{ key: PaginationKey; page: number }>) {
            state[action.payload.key] = action.payload.page;
        },
        resetPage(state, action: PayloadAction<PaginationKey>) {
            state[action.payload] = 1;
        },
    },
});

export const { setPage, resetPage } = paginationSlice.actions;
export default paginationSlice.reducer;
