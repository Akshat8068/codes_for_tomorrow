import { configureStore } from "@reduxjs/toolkit";
import post from "./post/postSlice"
const store = configureStore({
    reducer:{post}
})
export default store