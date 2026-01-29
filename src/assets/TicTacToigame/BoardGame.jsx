import React, { useState } from 'react'
import Square from './Square'

const BoardGame = () => {

    const [State, SetState] = useState (Array(9).fill(null));

    // console.log("state", State); 

    const HandleClick = (index) =>{
        console.log("Clicked on index", index);
        
    };
    




  return (
    <div className='board-container flex justify-evenly items-center'>


      <div className='board-row '></div>
      <Square onClick={() => HandleClick (0)}  value={State[0]} />
      <Square onClick={ () => HandleClick (1)} value={State[1]} />

      <Square onClick= { () => HandleClick (2)} value={State[2]} />

      

<div className='board-row'>
        
        <Square value={State[3]} />
      <Square value={State[4]} />
      <Square  value={State[5]} />

      </div>
<div className='board-row'>

      <Square  value={State[6]} />
      <Square value={State[7]} />
      <Square  value={State[8]} />


      </div>


    </div>
  );
};

export default BoardGame
