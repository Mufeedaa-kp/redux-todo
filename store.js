


import { configureStore } from "@reduxjs/toolkit"
import todoReducer from "./todoSlice1"
const store = configureStore({
  reducer:{
    todo:todoReducer
  }
})
export default store