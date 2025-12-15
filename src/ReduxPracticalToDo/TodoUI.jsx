
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTask, deletetodo } from './TodoSlicer.jsx'

const ToDoUI = () => {
    const todos = useSelector((state) => state.toDo.tasks)
    const dispatch = useDispatch()
    const [task, setTask] = React.useState('')
  return (
    <div>
      <h1>To-Do List</h1>
      <label htmlFor="todo">Enter the task: </label>
      <input type="text" id="todo" name="todo" value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={() => dispatch(addTask(task))}>Add Task</button>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.text}
                    <button onClick={() => dispatch(deletetodo(todo.id))}>Remove</button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ToDoUI
