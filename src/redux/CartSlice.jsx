import { createSlice } from "@reduxjs/toolkit";

const getCartItemKey = (item) => `${item.id}-${item.selectedWeight || "default"}`;

const createInitialState = () => ({
    products: [],
    totalQuantity: 0,
    totalPrice: 0,
});

const CartSlice = createSlice({
    name: "cart",
    initialState: createInitialState(),
    reducers: {
        setCartState(state, action) {
            return action.payload || createInitialState();
        },
        addToCart(state, action) {
            const newItem = action.payload;
            const productName = newItem.name || newItem.title;
            const cartKey = getCartItemKey(newItem);

            const existingItem = state.products.find(
                (item) => item.cartKey === cartKey
            );

            if (existingItem) {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            } else {
                state.products.push({
                    id: newItem.id,
                    cartKey,
                    name: productName,
                    price: newItem.price,
                    quantity: 1,
                    totalPrice: newItem.price,
                    image: newItem.image,
                    selectedWeight: newItem.selectedWeight || "",
                });
            }

            state.totalPrice += newItem.price;
            state.totalQuantity++;
        },
        removeFromCart(state, action) {
            const cartKey = action.payload;

            const existingItem = state.products.find((item) => item.cartKey === cartKey);

            if (existingItem) {
                state.totalPrice -= existingItem.totalPrice;
                state.totalQuantity -= existingItem.quantity;
                state.products = state.products.filter((item) => item.cartKey !== cartKey);
            }
        },
        increaseQuantity(state, action) {
            const cartKey = action.payload;
            const findItem = state.products.find((item) => item.cartKey === cartKey);

            if (findItem) {
                findItem.quantity++;
                findItem.totalPrice += findItem.price;
                state.totalQuantity++;
                state.totalPrice += findItem.price;
            }
        },
        decreaseQuantity(state, action) {
            const cartKey = action.payload;
            const findItem = state.products.find((item) => item.cartKey === cartKey);

            if (findItem && findItem.quantity > 1) {
                findItem.quantity--;
                findItem.totalPrice -= findItem.price;
                state.totalQuantity--;
                state.totalPrice -= findItem.price;
            }
        },
    },
});

export const {
    setCartState,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
} = CartSlice.actions;
export default CartSlice.reducer; 
