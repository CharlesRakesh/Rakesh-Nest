// cartSelectors.ts
//
// Single source of truth for every derived number the cart/checkout UI needs
// (item total, tax, delivery fee, grand total). Both Cart.tsx and Checkout.tsx
// import from here so they can never drift apart or show different totals.
//
// This file lives in src/store/slices/, and RootState is exported from
// src/store/index.tsx — one folder up.
import type { RootState } from "../index";
import type { CartItem } from "./cartSlice";

// ---- tweak these constants in one place if the business rules change ----
export const TAX_RATE = 0.05;       // 5%
export const DELIVERY_FEE = 50;     // shown struck-through, currently free
export const HANDLING_FEE = 10;     // shown struck-through, currently free
export const FREE_DELIVERY = true;
export const FREE_HANDLING = true;

export const selectCartItems = (state: RootState): CartItem[] => state.cart.items;

// Total number of distinct products in the cart (matches "3 products in your cart")
export const selectCartItemCount = (state: RootState): number =>
    selectCartItems(state).length;

// Total quantity across all products, if you ever want "6 items" instead of "3 products"
export const selectCartQuantityCount = (state: RootState): number =>
    selectCartItems(state).reduce((sum, item) => sum + item.quantity, 0);

// Item Total / Subtotal — sum of unitPrice * quantity for every line
export const selectItemTotal = (state: RootState): number =>
    selectCartItems(state).reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
    );

export const selectDeliveryFee = (state: RootState): number =>
    FREE_DELIVERY ? 0 : DELIVERY_FEE;

export const selectHandlingFee = (state: RootState): number =>
    FREE_HANDLING ? 0 : HANDLING_FEE;

export const selectTax = (state: RootState): number =>
    selectItemTotal(state) * TAX_RATE;

// Grand total = item total + delivery + handling + tax
export const selectGrandTotal = (state: RootState): number =>
    selectItemTotal(state) +
    selectDeliveryFee(state) +
    selectHandlingFee(state) +
    selectTax(state);