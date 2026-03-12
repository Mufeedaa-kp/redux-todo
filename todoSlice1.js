import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: "todo",
    initialState:{
        tasks:[]
    },
    reducers:{
        addtask:(state,action) => {
            state.tasks.push({
                id:Date.now(),
                text:action.payload
            })
        },
        deleteTask:(state,action) => {
            state.tasks=state.tasks.filter((task) => task.id !== action.payload)
        }
    }
})
export const {addtask,deleteTask} = todoSlice.actions
export default todoSlice.reducer