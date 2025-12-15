
import {configureStore} from '@reduxjs/toolkit'
import getReducer from './ReduxPracticalToDo/TodoSlicer.jsx'
export const store1 = configureStore({
    reducer: {
       todoreducer : getReducer
    }
})