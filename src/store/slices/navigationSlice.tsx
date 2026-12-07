import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * All header / off-canvas navigation UI state lives here. This is a single,
 * app-wide singleton (Header/HeaderMobile are mounted once via MainLayout),
 * so it's a good fit for the Redux store instead of prop-drilled local state.
 *
 * NOTE: things that are pure DOM measurement/refs (e.g. click-outside refs,
 * measured element heights) or high-frequency keystroke state (search text,
 * highlighted index while typing) intentionally stay as local useState/useRef
 * inside the components — see store/README.md for the full rationale.
 */
interface NavigationState {
    isMobileMenuOpen: boolean;
    isSearchOpen: boolean;
    isCategoryOpen: boolean;
    isMoreCategoriesOpen: boolean;
    mobileAccordionOpenItem: string | null;
    categoryDropdownOpen: boolean;
    categoryDropdownSelected: string;
    locationDropdownOpen: boolean;
    locationDropdownSelected: string;
}

const initialState: NavigationState = {
    isMobileMenuOpen: false,
    isSearchOpen: false,
    isCategoryOpen: false,
    isMoreCategoriesOpen: false,
    mobileAccordionOpenItem: null,
    categoryDropdownOpen: false,
    categoryDropdownSelected: "All Categories",
    locationDropdownOpen: false,
    locationDropdownSelected: "Your Location",
};

const navigationSlice = createSlice({
    name: "navigation",
    initialState,
    reducers: {
        openMobileMenu(state) {
            state.isMobileMenuOpen = true;
        },
        closeMobileMenu(state) {
            state.isMobileMenuOpen = false;
        },
        openSearch(state) {
            state.isSearchOpen = true;
        },
        closeSearch(state) {
            state.isSearchOpen = false;
        },
        toggleCategory(state) {
            state.isCategoryOpen = !state.isCategoryOpen;
        },
        closeCategory(state) {
            state.isCategoryOpen = false;
        },
        toggleMoreCategories(state) {
            state.isMoreCategoriesOpen = !state.isMoreCategoriesOpen;
        },
        closeMoreCategories(state) {
            state.isMoreCategoriesOpen = false;
        },
        toggleMobileAccordionItem(state, action: PayloadAction<string>) {
            state.mobileAccordionOpenItem =
                state.mobileAccordionOpenItem === action.payload ? null : action.payload;
        },
        closeMobileAccordion(state) {
            state.mobileAccordionOpenItem = null;
        },
        setCategoryDropdownOpen(state, action: PayloadAction<boolean>) {
            state.categoryDropdownOpen = action.payload;
        },
        selectCategoryDropdownValue(state, action: PayloadAction<string>) {
            state.categoryDropdownSelected = action.payload;
            state.categoryDropdownOpen = false;
        },
        setLocationDropdownOpen(state, action: PayloadAction<boolean>) {
            state.locationDropdownOpen = action.payload;
        },
        selectLocationDropdownValue(state, action: PayloadAction<string>) {
            state.locationDropdownSelected = action.payload;
            state.locationDropdownOpen = false;
        },
    },
});

export const {
    openMobileMenu,
    closeMobileMenu,
    openSearch,
    closeSearch,
    toggleCategory,
    closeCategory,
    toggleMoreCategories,
    closeMoreCategories,
    toggleMobileAccordionItem,
    closeMobileAccordion,
    setCategoryDropdownOpen,
    selectCategoryDropdownValue,
    setLocationDropdownOpen,
    selectLocationDropdownValue,
} = navigationSlice.actions;

export default navigationSlice.reducer;
