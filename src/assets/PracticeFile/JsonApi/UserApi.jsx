// import React, { useEffect, useState } from 'react'
// import { getUsers } from './JsonData'

// const UserApi = () => {
//     const [userData, setUserData] = useState (null)

//     useEffect ( () => {


//         getUsers().then( (users) => setUserData (users),
//         );



//     }, []);



//   return (
//     <div>
      

//       {userData ? userData.map( (e) => <UserCard name={e.name} username={e.username} email= {e.email} adress={e.adress}/>)};
//     </div>
//   )
// }

// export default UserApi


import React, { useEffect, useState } from 'react'
import { getUsers } from './JsonData'
import UserCard from './UserCard'

const UserApi = () => {

  const [userData, setUserData] = useState(null) // ✅ top level

  useEffect(() => {
    getUsers().then(users => setUserData(users)).catch((err)=>{
      console.log("Error",err);
      
    })
  }, [])

  return (
    <div className="p-4 flex flex-wrap gap-4 justify-center">
      {userData && userData.length > 0 ? (
        userData.map((e, index) => (
          <UserCard 
            key={index} 
            name={e.name} 
            username={e.username} 
            email={e.email} 
            address={e.address} // ✅ spelling fix
          />
        ))
      ) : (
        <p>No Data</p>
      )}
    </div>
  )
}

export default UserApi




