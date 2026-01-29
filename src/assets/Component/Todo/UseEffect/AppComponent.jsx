import React, {useEffect, useState} from 'react'

const AppComponent = () => {

    const [Visible, SetVisible] = useState (true)

    useEffect( () =>{
        console.log("App component is Mounting...");
        
    }, [])


  return (
    <div>
      <button onClick={ () => SetVisible (! Visible)}>Toggle</button>
    </div>
  )
}

export default AppComponent
