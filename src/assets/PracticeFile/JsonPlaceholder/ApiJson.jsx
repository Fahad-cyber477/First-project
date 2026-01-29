import React from 'react'
import { getusers } from './Responce'
import { useEffect } from 'react'




const ApiJson = () => {


  useEffect ( () => {
    getusers().then((users) => console.log(users)
    )
  }, []);




  return (
    <div>
      
    </div>
  )
}

export default ApiJson

// import React, { useEffect, useState } from 'react'
// import { getuser } from './Responce'

// const ApiJson = () => {

//   const [user, setUser] = useState(null)

//   useEffect(() => {
//     getuser().then((response) => {
//       console.log(response)
//       setUser(response)
//     })
//   }, [])

//   return (
//     <div>
//       <h1>Check Console for User Data</h1>
//     </div>
//   )
// }

// export default ApiJson

