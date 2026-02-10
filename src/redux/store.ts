import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Auth/authSlice"
import cardReducer  from "./Card/CardSlice";

export const store = configureStore({
    reducer:{
        auth:authReducer,
        card:cardReducer,
    }
})

 export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;