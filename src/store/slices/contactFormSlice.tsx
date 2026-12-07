import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ContactFormState {
    name: string;
    email: string;
    telephone: string;
    subject: string;
    message: string;
}

const initialState: ContactFormState = {
    name: "",
    email: "",
    telephone: "",
    subject: "",
    message: "",
};

const contactFormSlice = createSlice({
    name: "contactForm",
    initialState,
    reducers: {
        updateField(
            state,
            action: PayloadAction<{ field: keyof ContactFormState; value: string }>
        ) {
            state[action.payload.field] = action.payload.value;
        },
        resetForm() {
            return initialState;
        },
    },
});

export const { updateField, resetForm } = contactFormSlice.actions;
export default contactFormSlice.reducer;
