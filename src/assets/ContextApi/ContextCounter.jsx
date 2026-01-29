import React from 'react'
import { useContext } from 'react'
import { CounterContext } from './Context'
import Counter from './Counter'

const ContextCounter = () => {

    const counterState = useContext (CounterContext);
    console.log("context", counterState);
    
  return (
    <div>

        <h1>Counter Api {counterState.count}</h1>

      <Counter/>
      <Counter/>
      <Counter/>
      <Counter/>
    </div>
  )
}

export default ContextCounter
