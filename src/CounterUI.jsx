import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './CounterSlice';
import {useState} from 'react';

const CounterUI = () => {
    const [value1, setvalue1] = useState(0);
    const counterValue = useSelector(state=>state.counter.count);
    const dispatch  = useDispatch();

  return (
    <div>
        <h2>Count: {counterValue}</h2>
        <button onClick={()=>{dispatch(increment())}}>increment</button>
        <button onClick={()=>{dispatch(decrement())}}>decrement</button>
        <button onClick={()=>{dispatch(reset())}}>reset</button>
        <input type='number' value={value1} onChange={(e) => setvalue1(e.target)}/>
        <button onClick={()=>{dispatch(addbyNum(Number(value1)))}}>Add By Num</button>
    </div>
  )
}

export default CounterUI