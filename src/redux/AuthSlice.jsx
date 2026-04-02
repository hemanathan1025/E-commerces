import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentUser: null,
};

const AuthSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCurrentUser(state, action) {
            state.currentUser = action.payload;
        },
        clearCurrentUser(state) {
            state.currentUser = null;
        },
    },
});

export const { setCurrentUser, clearCurrentUser } = AuthSlice.actions;
export default AuthSlice.reducer;
