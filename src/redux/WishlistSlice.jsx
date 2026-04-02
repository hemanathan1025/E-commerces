import { createSlice } from "@reduxjs/toolkit";

const normalizeProduct = (product) => ({
    id: product.id,
    name: product.name || product.title,
    price: product.price,
    image: product.image,
    description: product.description || "",
});

const createInitialState = () => ({
    products: [],
    totalQuantity: 0,
});

const WishlistSlice = createSlice({
    name: "wishlist",
    initialState: createInitialState(),
    reducers: {
        setWishlistState(state, action) {
            return action.payload || createInitialState();
        },
        toggleWishlist(state, action) {
            const newItem = normalizeProduct(action.payload);
            const existingItemIndex = state.products.findIndex(
                (item) => item.id === newItem.id
            );

            if (existingItemIndex >= 0) {
                state.products.splice(existingItemIndex, 1);
                state.totalQuantity -= 1;
                return;
            }

            state.products.push(newItem);
            state.totalQuantity += 1;
        },
        removeFromWishlist(state, action) {
            const id = action.payload;
            const existingItemIndex = state.products.findIndex(
                (item) => item.id === id
            );

            if (existingItemIndex >= 0) {
                state.products.splice(existingItemIndex, 1);
                state.totalQuantity -= 1;
            }
        },
    },
});

export const { setWishlistState, toggleWishlist, removeFromWishlist } = WishlistSlice.actions;
export default WishlistSlice.reducer;
