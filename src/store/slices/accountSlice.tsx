import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AccountState {
    activeTab: string;
}

const initialState: AccountState = {
    activeTab: "dashboard",
};

const accountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {
        setActiveTab(state, action: PayloadAction<string>) {
            state.activeTab = action.payload;
        },
    },
});

export const { setActiveTab } = accountSlice.actions;
export default accountSlice.reducer;
