import { createSlice } from "@reduxjs/toolkit"
import { toast } from "react-hot-toast"

const CartSlice = createSlice({
    name: "Add to cart",
    initialState: [],
    reducers: {
        addProduct: (state, action) => {

            // console.log(action.payload);

            const existingProduct = state.find((item) => {

                return item.id == action.payload.id
            })

            if (!existingProduct) {

                state.push(action.payload)
            }
            else {
                existingProduct.qty++
            }

        },
        increaseQty: (state, action) => {

            const existingProduct = state.find((item) => {

                return item.id == action.payload
            })

            if (existingProduct.qty < existingProduct.quantity) {

                existingProduct.qty++
            }
            else {
                toast("Quantity cannot be more then stock",)
            }


        },
        decreaseQty: (state, action) => {


            const existingProduct = state.find((item) => {

                return item.id == action.payload
            })

            if (existingProduct.qty > 1) {

                existingProduct.qty--
            }
            else {
                toast("Quantity cannot be less then 1", {
                    type: "error"
                })
            }
        },
        removeProduct: (state, action) => {

            return state = state.filter((item) => {
                return item.id !== action.payload
            })


        },
    }
})

export const { addProduct, decreaseQty, increaseQty, removeProduct } = CartSlice.actions
export default CartSlice.reducer