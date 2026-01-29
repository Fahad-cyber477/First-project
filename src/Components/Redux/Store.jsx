
import {configureStore} from "@reduxjs/toolkit";

import  CartSlice  from "../Silices/CartSlice";
import JsonApi from "../Silices/Api";
export const store =configureStore({
    reducer:{

        Cart: CartSlice,
              [JsonApi.reducerPath]: JsonApi.reducer
    },


    middleware: (getDefaultMiddleware) =>

        getDefaultMiddleware().concat([JsonApi.middleware])


        

        

    
})