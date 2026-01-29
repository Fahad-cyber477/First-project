import React, { useEffect, useState } from 'react'

const UseEffect = () => {

  const [Count, setCount] = useState (0);

  const [Count2, setCount2] = useState(5);

    useEffect ( () => {
      console.log("UseEffect component is Mounting...");
      
    }, [])

   

    useEffect ( () => {
      console.log("Count got Updated", Count );
      return function () {
        console.log("Returning Count", Count);
        
      }

       return function () {
      console.log("UnMounting......");
      
    }
      
    }, [Count])
  return (
    <div>
      <h3>Count is {Count}</h3>
      <h3>Count is {Count2}</h3>
      <button onClick={() => setCount(Count + 1)}>Update</button>
      <button onClick={ () => setCount2 (Count2 + 1)}>Update2</button>
    </div>
  )
}

export default UseEffect
