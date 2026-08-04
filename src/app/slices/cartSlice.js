import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        test() {
            console.log('I am coming from the store')
        }
    }
})

export const { test } = cartSlice.actions;
export default cartSlice.reducer;