import { createSlice,nanoid } from '@reduxjs/toolkit';

const initialState = {
    todoitem : [{id:1, text: "Item1"}]
}

export const TodoSlicer = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            let newtodoitem = {
                id: nanoid(),
                text : action.payload
            }
            state.todoitem.push(newtodoitem)
        },

        deletetodo: (state, action) => {
            state.todoitem = state.todoitem.filter((item) => item.id !== action.payload)
        }
    }
});

export const { addTodo, deletetodo } = TodoSlicer.actions;
export default TodoSlicer.reducer;