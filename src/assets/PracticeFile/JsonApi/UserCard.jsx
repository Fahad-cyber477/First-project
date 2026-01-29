// import React from 'react'

// const UserCard = (props) => {
//   return (
//     <div>
//         <p>{props.id}</p>

//         <h3>{props.name}</h3>
//         <span>{props.username}</span>
//         <p>{props.emlail}</p>
//         <p>{props.adress.city}</p>
//         <p>{props.adress.street}</p>
//         <p>{props.adress.suite}</p>
//         <p>{props.adress.zipcode}</p>
//         <p>{props.phone}</p>
//         <p>{props.website}</p>
//         <p>{props.company}</p>

      


//     </div>
//   )
// }

// export default UserCard


import React from 'react'

const UserCard = (props) => {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <p>ID: {props.id}</p>
      <h3 className="font-bold text-lg">{props.name}</h3>
      <span>Username: {props.username}</span>
      <p>Email: {props.email}</p>

      <p>City: {props.address?.city}</p>
      <p>Street: {props.address?.street}</p>
      <p>Suite: {props.address?.suite}</p>
      <p>Zipcode: {props.address?.zipcode}</p>

      <p>Phone: {props.phone}</p>
      <p>Website: {props.website}</p>

      <p>Company: {props.company?.name}</p>
    </div>
  )
}

export default UserCard
