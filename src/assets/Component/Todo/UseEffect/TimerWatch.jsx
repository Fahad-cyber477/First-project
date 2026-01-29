import React, {useEffect, useState} from 'react'

const TimerWatch = () => {

    const [Time, SetTime] = useState (0);

    useEffect ( () =>{
        const Timer = setInterval ( () => SetTime(Time + 1), 1000);

        return function () {
            clearInterval (Timer)
        }
    }, [Time])
    
  return (
    <div>
      <h1>StopWatch</h1>
      <p>Curent Time is - {Time}</p>

    </div>
  )
}

export default TimerWatch
