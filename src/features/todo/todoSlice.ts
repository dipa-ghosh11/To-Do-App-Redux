import {createSlice} from '@reduxjs/toolkit';

interface Todo{
    id: number;
    text: string;
    completed:boolean
}

interface TodoState{
    todos: Todo[]
}

const initialState: TodoState={
    todos : []
}


const todoSlice= createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action)=>{
            const newTodo= {
                id: Date.now(),
                text: action.payload,
                completed: false,
            };
            state.todos.push(newTodo);
        },

        toggleComplete : (state, action)=>{
            const todo = state.todos.find((todo)=> todo.id === action.payload);
            if(todo){
                todo.completed= !todo.completed;
            } 
        },

        deleteTodo: (state, action )=>{
            const index=state.todos.findIndex((todo)=> todo.id === action.payload);
            if(index != -1){
                state.todos.splice(index, 1);
            }
        }

    }
})

export const {addTodo,toggleComplete, deleteTodo }= todoSlice.actions;
export default todoSlice.reducer;