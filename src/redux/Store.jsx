import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import cartReducer from "./CartSlice";
import productReducer from "./ProductSlice";
import wishlistReducer from "./WishlistSlice";
import {
    loadPersistedAuthState,
    loadPersistedState,
    savePersistedAuthState,
    savePersistedCommerceState,
} from "./localStorage";

const preloadedAuthState = loadPersistedAuthState();
const preloadedCommerceState = loadPersistedState(preloadedAuthState.currentUser);

const Store = configureStore({
    reducer: {
        auth: authReducer,
        cart: cartReducer,
        product: productReducer,
        wishlist: wishlistReducer,
    },
    preloadedState: {
        auth: preloadedAuthState,
        ...preloadedCommerceState,
    },
});

let previousUserId = preloadedAuthState.currentUser?.id || null;
let persistTimeoutId = null;

Store.subscribe(() => {
    const state = Store.getState();
    const nextUser = state.auth.currentUser;
    const nextUserId = nextUser?.id || null;

    savePersistedAuthState(nextUser);

    if (previousUserId !== nextUserId) {
        previousUserId = nextUserId;
        if (persistTimeoutId) {
            clearTimeout(persistTimeoutId);
        }
        return;
    }

    if (persistTimeoutId) {
        clearTimeout(persistTimeoutId);
    }

    persistTimeoutId = setTimeout(() => {
        const latestState = Store.getState();
        savePersistedCommerceState(latestState.auth.currentUser, latestState);
    }, 0);
});

export default Store;
