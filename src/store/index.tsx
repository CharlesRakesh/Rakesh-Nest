import { configureStore } from "@reduxjs/toolkit";

import navigationReducer from "./slices/navigationSlice";
import shopUiReducer from "./slices/shopUiSlice";
import checkoutReducer from "./slices/checkoutSlice";
import productDetailsReducer from "./slices/productDetailsSlice";
import quickViewReducer from "./slices/quickViewSlice";
import paginationReducer from "./slices/paginationSlice";
import contactFormReducer from "./slices/contactFormSlice";
import accountReducer from "./slices/accountSlice";
import vendorsUiReducer from "./slices/vendorsUiSlice";
import vendorDetailsUiReducer from "./slices/vendorDetailsUiSlice";
import blogsUiReducer from "./slices/blogsUiSlice";
import cartReducer from "./slices/cartSlice";
import shippingReducer from './slices/shippingSlice';


export const store = configureStore({
    reducer: {
        navigation: navigationReducer,
        shopUi: shopUiReducer,
        checkout: checkoutReducer,
        productDetails: productDetailsReducer,
        quickView: quickViewReducer,
        pagination: paginationReducer,
        contactForm: contactFormReducer,
        account: accountReducer,
        vendorsUi: vendorsUiReducer,
        vendorDetailsUi: vendorDetailsUiReducer,
        blogsUi: blogsUiReducer,
        cart: cartReducer,
        shipping: shippingReducer,
    },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;