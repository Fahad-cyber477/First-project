// import React from 'react'
// import { getRandomUser } from '.'
// import { useEffect, useState } from 'react'
// import UserCard from './UserCard';


// const GetUser = () => {

//     const [userData, setUserData] = useState (null);

//     useEffect ( () => {
//         getRandomUser().then( (user) => setUserData(user.results[0])
//         );
//     }, []);

//     const refresh = () => {
//           getRandomUser().then( (user) => setUserData(user.results[0])
//         );

//     };

    



//   return (
//     <div>

//         <button onClick={refresh}>Refresh User</button>

//         { userData &&  <UserCard data={userData}/>}
      
//     </div>
//   )
// }

// export default GetUser
import React, { useEffect, useState } from 'react'
import { getRandomUser } from '.'
import UserCard from './UserCard'

const GetUser = () => {

  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchUser = () => {
    setLoading(true)
    getRandomUser().then((user) => {
      setUserData(user.results[0])
      setLoading(false)
    })
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-4">


      {userData && <UserCard data={userData} />}

      <button
        onClick={fetchUser}
        className="mb-6 px-6 py-2 text-white font-semibold rounded-full mt-5
                   bg-black hover:bg-red-800 transition duration-300
                   shadow-lg hover:scale-105"
      >
        {loading ? 'Loading...' : 'Refresh User'}
      </button>
    </div>
  )
}

export default GetUser
