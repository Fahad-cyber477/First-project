// import React from 'react'

// const UserCard = (props) => {

//     console.log(props.data);
    



//   return (
//     <div>
//       <img className='user-img'/>
//       <h3> {props.data.name.first} </h3>
    
//       <p>{props.user.phone}</p>
//       <p>{props.user.location.city}, {props.user.location.state}</p>
//     </div>
//   )
// }

// export default UserCard

// import React from 'react'

// const UserCard = ({ data }) => {

//   if (!data) return null

//   return (
//     <div>
//       <img 
//         className='user-img'
//         src={data.picture?.large}
//         alt={data.name?.first}
//       />

//       <h3>{data.name?.first}</h3>
//       <h3>{data.name?.last}</h3>

//       <p>{data.phone}</p>
//       <p>{data.location?.city}, {data.location?.state}</p>
//     </div>
//   )
// }

// export default UserCard


import React from 'react'

const UserCard = ({ data }) => {

  if (!data) return null

  return (
    <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center">

      {/* User Image */}
      <img 
        className="w-28 h-28 mx-auto rounded-full border-4 border-indigo-500 mb-4"
        src={data.picture?.large}
        alt={data.name?.first}
      />

      {/* Name */}
      <h3 className="text-2xl font-bold text-gray-800">
        {data.name?.first} {data.name?.last}
      </h3>

      {/* Phone */}
      <p className="text-gray-500 mt-2">
        {data.phone}
      </p>

      {/* Location */}
      <p className="text-gray-600 mt-1">
        {data.location?.city}, {data.location?.state}
      </p>

    </div>
  )
}

export default UserCard

