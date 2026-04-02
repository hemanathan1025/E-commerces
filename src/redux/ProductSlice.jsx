import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    products : [],
    searchTerm: "",
}

const ProductSlice = createSlice(
    {
        name:"products",
        initialState,
        reducers :{
            setProducts(state, action){
                 state.products = action.payload
            },
            setSearchTerm(state, action) {
                state.searchTerm = action.payload;
            },
        },
    }
)


export const {setProducts, setSearchTerm} = ProductSlice.actions;
export default ProductSlice.reducer
