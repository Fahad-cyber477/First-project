import React, {useContext}  from 'react'
import { CounterContext } from '../ContextApi/Context'


const Counter = () => {
    const CounterContext = useContext (CounterContext);
  return (
    <div>


        <button onClick={ () =>CounterContext.setCount( CounterContext.count + 1) }>Increment</button>
        <button>Decrement</button>
      


    </div>
  )
}

export default Counter
