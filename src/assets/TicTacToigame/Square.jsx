import React from 'react'

const Square = (props) => {
  return (
    <div className='square border h-[100px] w-100 flex justify-center items-center m-12' >

        <h2> {props.value}</h2>
      
    </div>
  )
}

export default Square
