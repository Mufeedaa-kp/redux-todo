import { useDispatch, useSelector } from "react-redux";
import { addtask,deleteTask } from "./todoSlice1";
import { useState } from "react";
function TodoApp1(){
    const [input,setInput] = useState("")
   

    const todo = useSelector((state) => state.todo.tasks)
    const dispatch = useDispatch()

    const Add= ()=> {
        if(input === "") return
        
        dispatch(addtask(input))
        setInput("")
    }
    

    return(
        <>
        <input 
        value={input}
        placeholder="Enter a task"
        onChange={(e) => setInput(e.target.value)}
        />
        <button 
        onClick={Add}
        >Add Task</button>

        <ul>
            {todo.map(task => 
                <li key={task.id}>
                    {task.text}
                    <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
                </li>
            )}
        </ul>
        </>
    )
}
export default TodoApp1