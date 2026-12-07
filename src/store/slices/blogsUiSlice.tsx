import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type BlogsPerPage = 15 | 30 | 45 | 60 | "All";

type SortByOption = 
    | "Featured" 
    | "Newest" 
    | "Most comments" 
    | "Release Date";

interface BlogsUiState {
    isShowByOpen: boolean;
    isSortByOpen: boolean;
    blogsPerPage: BlogsPerPage;
    sortByValue: SortByOption;
}

const initialState: BlogsUiState = {
    isShowByOpen: false,
    isSortByOpen: false,
    blogsPerPage: 15,
    sortByValue: "Featured",
};

const blogsUiSlice = createSlice({
    name: "blogsUi",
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
        setBlogsPerPage(state, action: PayloadAction<BlogsPerPage>) {
            state.blogsPerPage = action.payload;
        },
        setSortByValue(state, action: PayloadAction<SortByOption>) {
            state.sortByValue = action.payload;
            state.isSortByOpen = false;
        },
    },
});

export const { toggleShowBy, closeShowBy, toggleSortBy, closeSortBy, setBlogsPerPage, setSortByValue } = blogsUiSlice.actions;
export default blogsUiSlice.reducer;