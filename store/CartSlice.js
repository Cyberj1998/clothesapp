import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: [],
    favoriteItems: [],
    cartTotalQuantity: 0,
    cartTotalAmount: 0,
}

const cartSlice = createSlice ({
    name: 'cart',
    initialState,
    reducers: {
        //-------add to cart reducer
        addToCart(state, action){
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id)

            if(itemIndex >= 0){
                state.cartItems[itemIndex].quantity += 1
            }else {
                const tempProduct = {...action.payload,quantity: 1}
                state.cartItems.push(tempProduct)
            }

            state.cartTotalQuantity += 1
            state.cartTotalAmount += action.payload.price
        },

        //-------add to favorite reducer
        addToFavorite(state, action){
            const itemIndex = state.favoriteItems.findIndex(item => item.id === action.payload.id)

            if(itemIndex >= 0){
                state.favoriteItems[itemIndex].quantity += 1
            }else {
                const tempProduct = {...action.payload,quantity: 1}
                state.favoriteItems.push(tempProduct)
            }
        },

        //--------remove from cart reducer
        removeFromCart(state,action){
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id)

            if(itemIndex >= 0){
                state.cartTotalQuantity -= state.cartItems[itemIndex].quantity
                state.cartTotalAmount -= state.cartItems[itemIndex].price * state.cartItems[itemIndex].quantity
                state.cartItems.splice(itemIndex, 1)
            }
        },

        //--------remove from favorite reducer
        removeFromFavorite(state, action) {
          const updatedFavorites = state.favoriteItems.filter(item => item.id !== action.payload.id)
          state.favoriteItems = updatedFavorites
        },


        //-------increase quantity
        increaseQuantity(state,action){
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id)

            if(itemIndex >= 0){
                state.cartItems[itemIndex].quantity += 1
                state.cartTotalQuantity += 1
                state.cartTotalAmount += state.cartItems[itemIndex].price
            }
        },

        //---------decrease quantity
        decreaseQuantity(state,action){
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id)

            if(itemIndex >= 0 && state.cartItems[itemIndex].quantity > 1){
                state.cartItems[itemIndex].quantity -= 1
                state.cartTotalQuantity -= 1
                state.cartTotalAmount -= state.cartItems[itemIndex].price
            }
        },

        //---------clean cart
        cleanCart(state){
            state.cartItems = []
            state.cartTotalQuantity = 0
            state.cartTotalAmount = 0
        },

        //---------clean favorite
        cleanFavorite(state){
            state.favoriteItems = []
        }

    }
})


export const { addToCart, addToFavorite, increaseQuantity, decreaseQuantity, removeFromCart, cleanCart, cleanFavorite, removeFromFavorite } = cartSlice.actions;
export default cartSlice.reducer;