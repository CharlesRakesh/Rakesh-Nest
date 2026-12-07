import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Shape of a product as it comes from your API / catalog — no quantity here.
export interface Product {
    id: string;
    name: string;
    image: string;
    unitPrice: number;
    minQuantity?: number; // defaults to 1
}

// A product once it's in the cart — quantity is added on entry, always
// starting at 1, the same way productDetailsSlice's initialState defaults
// quantity to 1 rather than baking it into the product data.
export interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

const toCartItem = (product: Product): CartItem => ({
    ...product,
    quantity: 1,
});

// Replace with your real product data (e.g. loaded from an API or localStorage).
// Note: no `quantity` field here — it's added by toCartItem below.
const initialProducts: Product[] = [
    {
        id: "field-roast-chao-cheese",
        name: "Field Roast Chao Cheese Creamy Original",
        image: "assets/imgs/shop/product-1-1.jpg",
        unitPrice: 2.51,
    },
    {
        id: "blue-diamond-almonds",
        name: "Blue Diamond Almonds Lightly Salted",
        image: "assets/imgs/shop/product-2-1.jpg",
        unitPrice: 3.2,
    },
    {
        id: "fresh-organic-mustard-leaves",
        name: "Fresh Organic Mustard Leaves Bell Pepper",
        image: "assets/imgs/shop/product-3-1.jpg",
        unitPrice: 2.43,
    },
];

const initialState: CartState = {
    items: initialProducts.map(toCartItem),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<Product>) => {
            const existing = state.items.find((i) => i.id === action.payload.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push(toCartItem(action.payload));
            }
        },
        increaseQuantity: (state, action: PayloadAction<string>) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) item.quantity += 1;
        },
        decreaseQuantity: (state, action: PayloadAction<string>) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) {
                const min = item.minQuantity ?? 1;
                item.quantity = Math.max(min, item.quantity - 1);
            }
        },
        setQuantity: (
            state,
            action: PayloadAction<{ id: string; quantity: number }>
        ) => {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (item) {
                const min = item.minQuantity ?? 1;
                item.quantity = Math.max(min, Math.floor(action.payload.quantity) || min);
            }
        },
        removeItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((i) => i.id !== action.payload);
        },
    },
});

export const { addItem, increaseQuantity, decreaseQuantity, setQuantity, removeItem } =
    cartSlice.actions;
export default cartSlice.reducer;