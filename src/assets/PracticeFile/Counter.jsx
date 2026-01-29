import React, { useState } from 'react'

const Counter = () => {

    const [Count, SetCount] = useState (0);

    // console.log(val);
    



  return (
    <div>
      <p> Current Value is - {Count}</p>
      <h2> Number is {Count % 2 === 0 ? "Even" : "Odd"}</h2>
      <button onClick={() => SetCount(Count + 1)}>Increment</button>
      <button onClick={() => SetCount (Count - 1)}>Decrement</button>
    </div>
  )
}

export default Counter
